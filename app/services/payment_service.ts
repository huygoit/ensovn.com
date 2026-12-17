import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import db from '@adonisjs/lucid/services/db'
import env from '#start/env'
import Order from '#models/order'
import PaymentTransaction from '#models/payment_transaction'
import VnpayService from '#services/vnpay_service'
import SettingsService from '#services/settings_service'
import MailService from '#services/mail_service'

export type VnpayResult = { order: Order | null; success: boolean; rspCode: string; message: string }

/**
 * Luồng thanh toán VNPay: tạo giao dịch, xử lý kết quả trả về (idempotent)
 */
export default class PaymentService {
  static async vnpayUrl(ctx: HttpContext, order: Order) {
    // Đơn quá hạn thanh toán nhưng chưa bị huỷ thì gia hạn thêm một lượt
    if (!order.paymentExpiresAt || order.paymentExpiresAt < DateTime.now().plus({ minutes: 2 })) {
      const { paymentTimeoutMinutes } = await SettingsService.get('checkout')
      order.paymentExpiresAt = DateTime.now().plus({ minutes: paymentTimeoutMinutes })
      await order.save()
    }
    const txnRef = `${order.code}${Date.now().toString().slice(-6)}`
    await PaymentTransaction.create({ orderId: order.id, provider: 'vnpay', txnRef, amount: order.total, status: 'pending' })

    return VnpayService.buildPaymentUrl({
      txnRef,
      amount: order.total,
      orderInfo: `Thanh toan don hang ${order.code}`,
      ipAddress: ctx.request.ip() === '::1' ? '127.0.0.1' : ctx.request.ip(),
      returnUrl: `${env.get('APP_URL')}/payment/vnpay/return`,
      locale: order.locale,
      expiresAt: order.paymentExpiresAt!,
    })
  }

  /**
   * Xử lý dữ liệu VNPay gửi về. Dùng chung cho IPN và return URL, chạy nhiều lần vẫn an toàn.
   * Mã phản hồi theo tài liệu IPN của VNPay.
   */
  static async handleVnpay(query: Record<string, unknown>): Promise<VnpayResult> {
    if (!VnpayService.verify(query)) return { order: null, success: false, rspCode: '97', message: 'Invalid signature' }

    const txnRef = String(query.vnp_TxnRef ?? '')
    const amount = Number(query.vnp_Amount ?? 0) / 100
    const success = query.vnp_ResponseCode === '00' && query.vnp_TransactionStatus === '00'

    return db.transaction(async (trx) => {
      const txn = await PaymentTransaction.query({ client: trx }).where('txn_ref', txnRef).forUpdate().first()
      if (!txn) return { order: null, success: false, rspCode: '01', message: 'Order not found' }
      const order = await Order.query({ client: trx }).where('id', txn.orderId).forUpdate().firstOrFail()
      if (txn.amount !== amount) return { order, success: false, rspCode: '04', message: 'Invalid amount' }
      if (txn.status !== 'pending') {
        return { order, success: txn.status === 'success', rspCode: '02', message: 'Order already confirmed' }
      }

      txn.useTransaction(trx).merge({ status: success ? 'success' : 'failed', payload: query })
      await txn.save()

      if (success && order.paymentStatus !== 'paid') {
        order.useTransaction(trx).merge({ paymentStatus: 'paid', paidAt: DateTime.now() })
        await order.save()
        trx.after('commit', () => MailService.paymentReceived(order))
      } else if (!success && order.paymentStatus === 'unpaid') {
        order.useTransaction(trx).merge({ paymentStatus: 'failed' })
        await order.save()
      }
      return { order, success, rspCode: '00', message: 'Confirm Success' }
    })
  }
}
