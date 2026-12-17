import { createHmac, timingSafeEqual } from 'node:crypto'
import { DateTime } from 'luxon'
import env from '#start/env'

/**
 * Cổng thanh toán VNPay phiên bản 2.1.0
 */
export default class VnpayService {
  static get configured() {
    return Boolean(env.get('VNPAY_TMN_CODE') && env.get('VNPAY_HASH_SECRET'))
  }

  /**
   * VNPay ký trên chuỗi query đã sắp xếp khoá, giá trị mã hoá kiểu form (khoảng trắng thành +)
   */
  static signData(params: Record<string, string>) {
    return Object.keys(params)
      .sort()
      .map((key) => `${key}=${encodeURIComponent(params[key]).replace(/%20/g, '+')}`)
      .join('&')
  }

  static sign(data: string) {
    return createHmac('sha512', env.get('VNPAY_HASH_SECRET') ?? '').update(data, 'utf8').digest('hex')
  }

  static buildPaymentUrl(input: {
    txnRef: string
    amount: number
    orderInfo: string
    ipAddress: string
    returnUrl: string
    locale: string
    expiresAt: DateTime
  }) {
    const now = DateTime.now().setZone('Asia/Ho_Chi_Minh')
    const params: Record<string, string> = {
      vnp_Version: '2.1.0',
      vnp_Command: 'pay',
      vnp_TmnCode: env.get('VNPAY_TMN_CODE') ?? '',
      vnp_Amount: String(input.amount * 100),
      vnp_CurrCode: 'VND',
      vnp_TxnRef: input.txnRef,
      vnp_OrderInfo: input.orderInfo,
      vnp_OrderType: 'other',
      vnp_Locale: input.locale === 'en' ? 'en' : 'vn',
      vnp_ReturnUrl: input.returnUrl,
      vnp_IpAddr: input.ipAddress,
      vnp_CreateDate: now.toFormat('yyyyMMddHHmmss'),
      vnp_ExpireDate: input.expiresAt.setZone('Asia/Ho_Chi_Minh').toFormat('yyyyMMddHHmmss'),
    }
    const data = this.signData(params)
    return `${env.get('VNPAY_URL')}?${data}&vnp_SecureHash=${this.sign(data)}`
  }

  /**
   * Kiểm tra chữ ký của dữ liệu VNPay gửi về (return URL hoặc IPN)
   */
  static verify(query: Record<string, unknown>) {
    const received = String(query.vnp_SecureHash ?? '')
    const params: Record<string, string> = {}
    for (const [key, value] of Object.entries(query)) {
      if (key.startsWith('vnp_') && key !== 'vnp_SecureHash' && key !== 'vnp_SecureHashType') {
        params[key] = String(value)
      }
    }
    const expected = this.sign(this.signData(params))
    if (received.length !== expected.length) return false
    return timingSafeEqual(Buffer.from(received.toLowerCase()), Buffer.from(expected))
  }
}
