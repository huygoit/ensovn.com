import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import type { Authenticators } from '@adonisjs/auth/types'

/**
 * Chưa đăng nhập thì chuyển về trang đăng nhập theo ngôn ngữ hiện tại
 */
export default class AuthMiddleware {
  async handle(
    ctx: HttpContext,
    next: NextFn,
    options: {
      guards?: (keyof Authenticators)[]
    } = {}
  ) {
    const locale = ctx.i18n?.locale ?? 'vi'
    const back = encodeURIComponent(ctx.request.url(true))
    await ctx.auth.authenticateUsing(options.guards, { loginRoute: `/${locale}/login?next=${back}` })
    return next()
  }
}
