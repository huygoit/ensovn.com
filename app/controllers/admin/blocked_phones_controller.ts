import type { HttpContext } from '@adonisjs/core/http'
import BlockedPhone from '#models/blocked_phone'
import { blockedPhoneValidator } from '#validators/admin'
import { flashOk, log } from '#controllers/admin/helpers'

export default class AdminBlockedPhonesController {
  async index({ inertia }: HttpContext) {
    const phones = await BlockedPhone.query().orderBy('created_at', 'desc')
    return inertia.render('admin/blocked_phones/index', {
      phones: phones.map((p) => ({ id: p.id, phone: p.phone, reason: p.reason, createdAt: p.createdAt.toISO()! })),
    })
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(blockedPhoneValidator)
    await BlockedPhone.updateOrCreate({ phone: data.phone }, { phone: data.phone, reason: data.reason ?? null, createdBy: ctx.auth.user!.id })
    await log(ctx, 'blocked_phone.add', null, { phone: data.phone })
    flashOk(ctx, 'Đã chặn số điện thoại')
    return ctx.response.redirect().back()
  }

  async destroy(ctx: HttpContext) {
    await (await BlockedPhone.findOrFail(ctx.params.id)).delete()
    flashOk(ctx, 'Đã bỏ chặn')
    return ctx.response.redirect().back()
  }
}
