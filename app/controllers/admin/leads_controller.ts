import type { HttpContext } from '@adonisjs/core/http'
import Lead from '#models/lead'
import { leadStatusValidator } from '#validators/admin'
import { flashOk, paginate } from '#controllers/admin/helpers'

export default class AdminLeadsController {
  async index(ctx: HttpContext) {
    const status = ctx.request.input('status', '')
    const query = Lead.query().orderBy('created_at', 'desc')
    if (status) query.where('status', status)
    const { data, meta } = await paginate(query, ctx)
    return ctx.inertia.render('admin/leads/index', {
      leads: data.map((l) => ({
        id: l.id,
        type: l.type,
        name: l.name,
        phone: l.phone,
        email: l.email,
        company: l.company,
        message: l.message,
        status: l.status,
        createdAt: l.createdAt.toISO()!,
      })),
      meta,
      filters: { status },
    })
  }

  async update(ctx: HttpContext) {
    const lead = await Lead.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(leadStatusValidator)
    lead.status = data.status
    await lead.save()
    flashOk(ctx, 'Đã cập nhật')
    return ctx.response.redirect().back()
  }
}
