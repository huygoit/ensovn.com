import type { HttpContext } from '@adonisjs/core/http'
import Category from '#models/category'
import { categoryValidator } from '#validators/admin'
import { flashOk, log, rememberSlug, uniqueCatalogSlug, vi } from '#controllers/admin/helpers'
import NavigationService from '#services/navigation_service'

const ICONS = ['refrigerator', 'cooking-pot', 'shirt', 'footprints', 'archive', 'car', 'package']

export default class AdminCategoriesController {
  async index({ inertia }: HttpContext) {
    const categories = await Category.query().orderBy('sort_order').withCount('products')
    return inertia.render('admin/categories/index', {
      categories: categories.map((c) => ({
        id: c.id,
        name: vi(c.name),
        slug: c.slug.vi,
        icon: c.icon,
        isActive: c.isActive,
        sortOrder: c.sortOrder,
        products: Number(c.$extras.products_count),
      })),
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('admin/categories/form', { category: null, icons: ICONS })
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(categoryValidator)
    const category = await Category.create(await this.attributes(data, null))
    NavigationService.clear()
    await log(ctx, 'category.create', { type: 'category', id: category.id })
    flashOk(ctx, 'Đã thêm danh mục')
    return ctx.response.redirect('/admin/categories')
  }

  async edit(ctx: HttpContext) {
    const c = await Category.findOrFail(ctx.params.id)
    return ctx.inertia.render('admin/categories/form', {
      icons: ICONS,
      category: { id: c.id, name: c.name, slug: c.slug, description: c.description, icon: c.icon, isActive: c.isActive, sortOrder: c.sortOrder },
    })
  }

  async update(ctx: HttpContext) {
    const category = await Category.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(categoryValidator)
    const before = category.slug
    category.merge(await this.attributes(data, category.id))
    await category.save()
    await rememberSlug('category', category.id, before, category.slug)
    await log(ctx, 'category.update', { type: 'category', id: category.id })
    flashOk(ctx, 'Đã cập nhật danh mục')
    return ctx.response.redirect('/admin/categories')
  }

  async destroy(ctx: HttpContext) {
    const category = await Category.findOrFail(ctx.params.id)
    await category.delete()
    NavigationService.clear()
    await log(ctx, 'category.delete', { type: 'category', id: category.id })
    flashOk(ctx, 'Đã xoá danh mục')
    return ctx.response.redirect().back()
  }

  private async attributes(data: { name_vi: string; name_en?: string | null; slug_vi?: string | null; slug_en?: string | null; description_vi?: string | null; description_en?: string | null; icon: string; isActive?: boolean; sortOrder?: number }, ignoreId: number | null) {
    const ignore = { categoryId: ignoreId ?? undefined }
    const viSlug = await uniqueCatalogSlug(data.slug_vi || data.name_vi, 'vi', ignore)
    const enSlug = await uniqueCatalogSlug(data.slug_en || data.name_en || data.name_vi, 'en', ignore)
    return {
      name: { vi: data.name_vi, en: data.name_en || data.name_vi },
      slug: { vi: viSlug, en: enSlug },
      description: data.description_vi ? { vi: data.description_vi, en: data.description_en || data.description_vi } : null,
      icon: data.icon,
      isActive: Boolean(data.isActive),
      sortOrder: data.sortOrder ?? 0,
    }
  }
}
