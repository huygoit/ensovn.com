import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

/**
 * Chỉ nhân viên và admin được vào trang quản trị. Tài khoản đã bật 2FA phải
 * xác thực mã trong phiên hiện tại.
 */
export default class StaffMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    const user = ctx.auth.user
    if (!user || !user.isStaff || user.isBlocked) {
      return ctx.response.redirect('/vi/login?next=/admin')
    }
    if (user.twoFactorEnabled && ctx.session.get('2fa_passed') !== user.id) {
      return ctx.response.redirect('/vi/login/2fa')
    }
    return next()
  }
}
