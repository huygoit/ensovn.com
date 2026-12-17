import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export type UtmData = { source?: string; medium?: string; campaign?: string; referrer?: string }

/**
 * Ghi nhận nguồn truy cập đầu tiên (UTM, trang giới thiệu) trong 30 ngày để gắn vào đơn hàng
 */
export default class UtmMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    const { request, response } = ctx
    if (request.method() === 'GET' && !request.header('x-inertia') && !request.cookie('utm')) {
      const qs = request.qs()
      const referrer = request.header('referer') ?? ''
      const external = referrer && !referrer.includes(request.host() ?? '')
      if (qs.utm_source || external) {
        const data: UtmData = {
          source: qs.utm_source ? String(qs.utm_source).slice(0, 100) : undefined,
          medium: qs.utm_medium ? String(qs.utm_medium).slice(0, 100) : undefined,
          campaign: qs.utm_campaign ? String(qs.utm_campaign).slice(0, 100) : undefined,
          referrer: external ? referrer.slice(0, 500) : undefined,
        }
        response.cookie('utm', data, { maxAge: '30d', httpOnly: true, sameSite: 'lax' })
      }
    }
    return next()
  }
}
