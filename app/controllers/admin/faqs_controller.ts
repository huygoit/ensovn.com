import type { HttpContext } from '@adonisjs/core/http'
import Faq from '#models/faq'
import { faqValidator } from '#validators/admin'
import { flashOk, vi } from '#controllers/admin/helpers'
import type { Translatable } from '#database/json_column'

const t = (data: Record<string, any>, name: string): Translatable | null =>
  data[`${name}_vi`] ? { vi: data[`${name}_vi`], en: data[`${name}_en`] || data[`${name}_vi`] } : null

const required = (data: Record<string, any>, name: string): Translatable => t(data, name) ?? { vi: '', en: '' }

export default class AdminFaqsController {
  async index({ inertia }: HttpContext) {
    const faqs = await Faq.query().orderBy('group').orderBy('sort_order')
    return inertia.render('admin/faqs/index', {
      faqs: faqs.map((f) => ({ id: f.id, question: vi(f.question), group: f.group, showOnHome: f.showOnHome, isActive: f.isActive, sortOrder: f.sortOrder })),
    })
  }

  async create(ctx: HttpContext) {
    return ctx.inertia.render('admin/faqs/form', { faq: null })
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(faqValidator)
    await Faq.create(this.attributes(data))
    flashOk(ctx, 'Đã thêm câu hỏi')
    return ctx.response.redirect('/admin/faqs')
  }

  async edit(ctx: HttpContext) {
    const f = await Faq.findOrFail(ctx.params.id)
    return ctx.inertia.render('admin/faqs/form', { faq: { id: f.id, question: f.question, answer: f.answer, group: f.group, showOnHome: f.showOnHome, isActive: f.isActive, sortOrder: f.sortOrder } })
  }

  async update(ctx: HttpContext) {
    const faq = await Faq.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(faqValidator)
    faq.merge(this.attributes(data))
    await faq.save()
    flashOk(ctx, 'Đã cập nhật câu hỏi')
    return ctx.response.redirect('/admin/faqs')
  }

  async destroy(ctx: HttpContext) {
    await (await Faq.findOrFail(ctx.params.id)).delete()
    flashOk(ctx, 'Đã xoá câu hỏi')
    return ctx.response.redirect().back()
  }

  private attributes(data: Record<string, any>) {
    return {
      question: required(data, 'question'),
      answer: required(data, 'answer'),
      group: data.group,
      showOnHome: Boolean(data.showOnHome),
      isActive: Boolean(data.isActive),
      sortOrder: data.sortOrder ?? 0,
    }
  }
}
