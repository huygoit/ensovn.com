import type { HttpContext } from '@adonisjs/core/http'
import logger from '@adonisjs/core/services/logger'
import i18nManager from '@adonisjs/i18n/services/main'
import PaymentService from '#services/payment_service'
import OrderAccess from '#services/order_access'

export default class PaymentsController {
  /**
   * VNPay chuyển khách về sau khi thanh toán
   */
  async vnpayReturn(ctx: HttpContext) {
    const result = await PaymentService.handleVnpay(ctx.request.qs())
    if (!result.order) return ctx.response.redirect('/')

    const locale = result.order.locale
    const t = i18nManager.locale(locale)
    OrderAccess.grant(ctx, result.order.code)
    ctx.session.flash(result.success ? 'success' : 'error', t.t(result.success ? 'messages.order.paySuccess' : 'messages.order.payFailed'))
    return ctx.response.redirect(`/${locale}/orders/${result.order.code}${result.success ? '/thank-you' : ''}`)
  }

  /**
   * VNPay gọi máy chủ-tới-máy chủ để báo kết quả giao dịch
   */
  async vnpayIpn({ request }: HttpContext) {
    try {
      const result = await PaymentService.handleVnpay(request.qs())
      return { RspCode: result.rspCode, Message: result.message }
    } catch (error) {
      logger.error({ err: error }, 'Lỗi xử lý IPN VNPay')
      return { RspCode: '99', Message: 'Unknown error' }
    }
  }
}
