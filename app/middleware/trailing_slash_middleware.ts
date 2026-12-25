import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

/**
 * Bỏ dấu / cuối URL để mỗi trang chỉ còn một địa chỉ chuẩn
 */
export default class TrailingSlashMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    const method = ctx.request.method()
    const path = ctx.request.parsedUrl.pathname ?? '/'
    if ((method === 'GET' || method === 'HEAD') && path.length > 1 && path.endsWith('/')) {
      const query = ctx.request.parsedUrl.query
      return ctx.response.redirect().withQs(false).status(301).toPath(`${path.replace(/\/+$/, '')}${query ? `?${query}` : ''}`)
    }
    return next()
  }
}
