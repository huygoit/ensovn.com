import type { HttpContext } from '@adonisjs/core/http'
import Page from '#models/page'
import NavigationService from '#services/navigation_service'
import { pageValidator } from '#validators/admin'
import { flashOk, log, rememberSlug, uniqueSlug, vi } from '#controllers/admin/helpers'
import type { Translatable } from '#database/json_column'

const t = (data: Record<string, any>, name: string): Translatable | null =>
  data[`${name}_vi`] ? { vi: data[`${name}_vi`], en: data[`${name}_en`] || data[`${name}_vi`] } : null

const required = (data: Record<string, any>, name: string): Translatable => t(data, name) ?? { vi: '', en: '' }

async function slugs(data: Record<string, any>, ignoreId: number | null) {
  return {
    vi: data.slug_vi || (await uniqueSlug(Page, data.title_vi, 'slug', 'vi', ignoreId ?? undefined)),
    en: data.slug_en || (await uniqueSlug(Page, data.title_en || data.title_vi, 'slug', 'en', ignoreId ?? undefined)),
  }
}

export default class AdminPagesController {
  async index({ inertia }: HttpContext) {
    const pages = await Page.query().orderBy('sort_order')
    return inertia.render('admin/pages/index', {
      pages: pages.map((p) => ({ id: p.id, title: vi(p.title), slug: p.slug.vi, type: p.type, showInFooter: p.showInFooter, isActive: p.isActive })),
    })
  }

  async create(ctx: HttpContext) {
    return ctx.inertia.render('admin/pages/form', { page: null })
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(pageValidator)
    const page = await Page.create({ ...(await this.attributes(data, null)) })
    NavigationService.clear()
    await log(ctx, 'page.create', { type: 'page', id: page.id })
    flashOk(ctx, 'Đã tạo trang')
    return ctx.response.redirect('/admin/pages')
  }

  async edit(ctx: HttpContext) {
    const p = await Page.findOrFail(ctx.params.id)
    return ctx.inertia.render('admin/pages/form', {
      page: { id: p.id, title: p.title, slug: p.slug, content: p.content, metaDescription: p.metaDescription, type: p.type, showInFooter: p.showInFooter, isActive: p.isActive, sortOrder: p.sortOrder },
    })
  }

  async update(ctx: HttpContext) {
    const page = await Page.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(pageValidator)
    const before = page.slug
    page.merge(await this.attributes(data, page.id))
    await page.save()
    await rememberSlug('page', page.id, before, page.slug)
    await log(ctx, 'page.update', { type: 'page', id: page.id })
    flashOk(ctx, 'Đã cập nhật trang')
    return ctx.response.redirect('/admin/pages')
  }

  async destroy(ctx: HttpContext) {
    const page = await Page.findOrFail(ctx.params.id)
    await page.delete()
    NavigationService.clear()
    flashOk(ctx, 'Đã xoá trang')
    return ctx.response.redirect().back()
  }

  private async attributes(data: Record<string, any>, ignoreId: number | null) {
    return {
      title: required(data, 'title'),
      slug: await slugs(data, ignoreId),
      content: required(data, 'content'),
      metaDescription: t(data, 'metaDescription'),
      type: data.type,
      showInFooter: Boolean(data.showInFooter),
      isActive: Boolean(data.isActive),
      sortOrder: data.sortOrder ?? 0,
    }
  }
}




