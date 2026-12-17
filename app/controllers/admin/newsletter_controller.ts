import type { HttpContext } from '@adonisjs/core/http'
import NewsletterSubscriber from '#models/newsletter_subscriber'
import { paginate } from '#controllers/admin/helpers'

export default class AdminNewsletterController {
  async index(ctx: HttpContext) {
    const { data, meta } = await paginate(NewsletterSubscriber.query().orderBy('created_at', 'desc'), ctx, 50)
    const total = await NewsletterSubscriber.query().whereNull('unsubscribed_at').count('* as total')
    return ctx.inertia.render('admin/newsletter/index', {
      subscribers: data.map((s) => ({ id: s.id, email: s.email, locale: s.locale, unsubscribed: Boolean(s.unsubscribedAt), createdAt: s.createdAt.toISO()! })),
      meta,
      active: Number(total[0].$extras.total),
    })
  }

  async export(ctx: HttpContext) {
    const rows = await NewsletterSubscriber.query().whereNull('unsubscribed_at').orderBy('created_at')
    const csv = ['email,locale,ngay_dang_ky', ...rows.map((s) => `${s.email},${s.locale},${s.createdAt.toFormat('dd/MM/yyyy')}`)].join('\r\n')
    ctx.response.header('Content-Type', 'text/csv; charset=utf-8')
    ctx.response.header('Content-Disposition', 'attachment; filename="newsletter.csv"')
    return ctx.response.send(`\uFEFF${csv}`)
  }
}
