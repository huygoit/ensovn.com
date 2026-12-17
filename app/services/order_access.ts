import type { HttpContext } from '@adonisjs/core/http'
import type Order from '#models/order'

const KEY = 'order_access'

/**
 * Khách vãng lai được xem đơn của mình qua phiên làm việc (sau khi đặt hàng
 * hoặc tra cứu đúng mã đơn + số điện thoại). Chủ tài khoản luôn xem được đơn của mình.
 */
export default class OrderAccess {
  static grant(ctx: HttpContext, code: string) {
    const codes: string[] = ctx.session.get(KEY, [])
    if (!codes.includes(code)) ctx.session.put(KEY, [...codes, code].slice(-20))
  }

  static allowed(ctx: HttpContext, order: Order) {
    if (ctx.auth.user && order.userId === ctx.auth.user.id) return true
    const codes: string[] = ctx.session.get(KEY, [])
    return codes.includes(order.code)
  }
}
