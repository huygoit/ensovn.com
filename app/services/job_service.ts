import { DateTime } from 'luxon'
import logger from '@adonisjs/core/services/logger'
import env from '#start/env'
import CareReminder from '#models/care_reminder'
import Cart from '#models/cart'
import Order from '#models/order'
import ProductVariant from '#models/product_variant'
import Setting from '#models/setting'
import StockNotification from '#models/stock_notification'
import MailService from '#services/mail_service'
import NotificationService from '#services/notification_service'
import OrderService from '#services/order_service'
import { tr } from '#services/i18n_helpers'

const BATCH = 100

const appUrl = () => env.get('APP_URL').replace(/\/$/, '')

export type JobReport = {
  careReminders: number
  abandonedCarts: number
  cancelledPayments: number
  backInStock: number
  lowStock: number
}

/**
 * Các việc chạy định kỳ. Không cần Redis: cron gọi `node ace jobs:run`.
 */
export default class JobService {
  static async run(): Promise<JobReport> {
    MailService.immediate = true
    try {
      const [careReminders, abandonedCarts, cancelledPayments, backInStock, lowStock] = await Promise.all([
        this.careReminders(),
        this.abandonedCarts(),
        this.cancelUnpaid(),
        this.backInStock(),
        this.lowStock(),
      ])
      return { careReminders, abandonedCarts, cancelledPayments, backInStock, lowStock }
    } finally {
      MailService.immediate = false
    }
  }

  /**
   * Nhắc làm khô (lặp mỗi chu kỳ) và nhắc thay hạt khi đến hạn
   */
  private static async careReminders() {
    const due = await CareReminder.query()
      .whereNull('sent_at')
      .whereNull('cancelled_at')
      .where('due_at', '<=', DateTime.now().toSQL()!)
      .preload('product')
      .preload('order')
      .limit(BATCH)

    let sent = 0
    for (const reminder of due) {
      try {
        if (!reminder.product || !reminder.order || ['cancelled', 'returned'].includes(reminder.order.status)) {
          reminder.cancelledAt = DateTime.now()
          await reminder.save()
          continue
        }
        const locale = reminder.locale || reminder.order.locale
        const name = tr(reminder.product.name, locale)
        const slug = tr(reminder.product.slug, locale)
        await MailService.careReminder(reminder.email, locale, reminder.type === 'replace' ? 'replace' : 'dry', name, `${appUrl()}/${locale}/products/${slug}`)
        reminder.sentAt = DateTime.now()
        await reminder.save()
        sent++

        if (reminder.type === 'dry' && reminder.product.dryIntervalDays) {
          const next = DateTime.now().plus({ days: reminder.product.dryIntervalDays })
          const end = reminder.order.deliveredAt?.plus({ days: reminder.product.lifetimeDays ?? 365 })
          if (!end || next < end) {
            await CareReminder.create({
              orderId: reminder.orderId,
              productId: reminder.productId,
              type: 'dry',
              email: reminder.email,
              locale,
              dueAt: next,
            })
          }
        }
      } catch (error) {
        logger.error({ err: error, id: reminder.id }, 'Nhắc chăm sóc hạt thất bại')
      }
    }
    return sent
  }

  /**
   * Một email cho giỏ có email, còn hàng, bỏ hơn 1 giờ và chưa từng nhắc
   */
  private static async abandonedCarts() {
    const carts = await Cart.query()
      .whereNull('converted_at')
      .whereNull('reminder_sent_at')
      .whereNotNull('email')
      .where('updated_at', '<=', DateTime.now().minus({ hours: 1 }).toSQL()!)
      .preload('items', (q) => q.preload('variant', (v) => v.preload('product')))
      .limit(BATCH)

    let sent = 0
    for (const cart of carts) {
      const lines = cart.items
        .filter((item) => item.variant?.product)
        .map((item) => `${tr(item.variant.product.name, cart.locale)} × ${item.quantity}`)
      if (!lines.length || !cart.email) {
        cart.reminderSentAt = DateTime.now()
        await cart.save()
        continue
      }
      try {
        await MailService.abandonedCart(cart.email, cart.locale, lines)
        cart.reminderSentAt = DateTime.now()
        await cart.save()
        sent++
      } catch (error) {
        logger.error({ err: error, id: cart.id }, 'Nhắc giỏ bỏ quên thất bại')
      }
    }
    return sent
  }

  /**
   * Đơn VNPay quá hạn chưa thanh toán thì huỷ và hoàn kho
   */
  private static async cancelUnpaid() {
    const orders = await Order.query()
      .where('status', 'pending')
      .where('payment_method', 'vnpay')
      .whereIn('payment_status', ['unpaid', 'failed'])
      .whereNotNull('payment_expires_at')
      .where('payment_expires_at', '<', DateTime.now().toSQL()!)
      .limit(BATCH)

    let cancelled = 0
    for (const order of orders) {
      try {
        await OrderService.changeStatus(order, 'cancelled', { type: 'system' }, 'Quá hạn thanh toán VNPay')
        await MailService.orderStatusChanged(order)
        cancelled++
      } catch (error) {
        logger.error({ err: error, code: order.code }, 'Huỷ đơn VNPay quá hạn thất bại')
      }
    }
    return cancelled
  }

  /**
   * Báo khách đã đăng ký khi biến thể có tồn kho trở lại
   */
  private static async backInStock() {
    const rows = await StockNotification.query()
      .whereNull('notified_at')
      .whereHas('variant', (q) => q.where('stock', '>', 0).where('is_active', true))
      .preload('variant', (q) => q.preload('product'))
      .limit(BATCH)

    let sent = 0
    for (const row of rows) {
      try {
        const name = `${tr(row.variant.product.name, row.locale)}`
        const slug = tr(row.variant.product.slug, row.locale)
        await MailService.backInStock(row.email, row.locale, name, `${appUrl()}/${row.locale}/products/${slug}`)
        row.notifiedAt = DateTime.now()
        await row.save()
        sent++
      } catch (error) {
        logger.error({ err: error, id: row.id }, 'Báo có hàng thất bại')
      }
    }
    return sent
  }

  /**
   * Cảnh báo tồn kho thấp, mỗi ngày một lần
   */
  private static async lowStock() {
    const today = DateTime.now().setZone('Asia/Ho_Chi_Minh').toISODate()!
    const state = await Setting.find('jobs')
    const value = (state?.value ?? {}) as { lowStockOn?: string }
    if (value.lowStockOn === today) return 0

    const variants = await ProductVariant.query()
      .where('is_active', true)
      .whereRaw('stock <= low_stock_threshold')
      .preload('product')
      .orderBy('stock')
      .limit(50)
    if (!variants.length) return 0

    await NotificationService.lowStock(variants)
    await Setting.updateOrCreate({ key: 'jobs' }, { key: 'jobs', value: { ...value, lowStockOn: today } })
    return variants.length
  }
}
