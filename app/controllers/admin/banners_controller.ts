import type { HttpContext } from '@adonisjs/core/http'
import Banner from '#models/banner'
import ImageService, { IMAGE_RULES } from '#services/image_service'
import { imageUrl } from '#services/catalog_service'
import { bannerValidator } from '#validators/admin'
import { flashOk, log, parseDateTime, vi } from '#controllers/admin/helpers'

export default class AdminBannersController {
  async index({ inertia }: HttpContext) {
    const banners = await Banner.query().orderBy('sort_order')
    return inertia.render('admin/banners/index', {
      banners: banners.map((b) => ({
        id: b.id,
        title: vi(b.title),
        image: imageUrl(b.imagePath, 400),
        sortOrder: b.sortOrder,
        isActive: b.isActive,
        endsAt: b.endsAt?.toISO()! ?? null,
      })),
    })
  }

  async create(ctx: HttpContext) {
    return ctx.inertia.render('admin/banners/form', { banner: null })
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(bannerValidator)
    const image = ctx.request.file('image', IMAGE_RULES)
    const mobile = ctx.request.file('mobileImage', IMAGE_RULES)
    const banner = await Banner.create({
      ...this.attributes(data),
      imagePath: image && !image.hasErrors ? await ImageService.store(image, 'banners') : null,
      mobileImagePath: mobile && !mobile.hasErrors ? await ImageService.store(mobile, 'banners') : null,
    })
    await log(ctx, 'banner.create', { type: 'banner', id: banner.id })
    flashOk(ctx, 'Đã thêm banner')
    return ctx.response.redirect('/admin/banners')
  }

  async edit(ctx: HttpContext) {
    const b = await Banner.findOrFail(ctx.params.id)
    return ctx.inertia.render('admin/banners/form', {
      banner: {
        id: b.id,
        title: b.title,
        subtitle: b.subtitle,
        ctaLabel: b.ctaLabel,
        linkUrl: b.linkUrl,
        sortOrder: b.sortOrder,
        startsAt: b.startsAt?.toFormat("yyyy-MM-dd'T'HH:mm") ?? '',
        endsAt: b.endsAt?.toFormat("yyyy-MM-dd'T'HH:mm") ?? '',
        isActive: b.isActive,
        image: imageUrl(b.imagePath, 800),
        mobileImage: imageUrl(b.mobileImagePath, 800),
      },
    })
  }

  async update(ctx: HttpContext) {
    const banner = await Banner.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(bannerValidator)
    const image = ctx.request.file('image', IMAGE_RULES)
    const mobile = ctx.request.file('mobileImage', IMAGE_RULES)
    banner.merge(this.attributes(data))
    if (image && !image.hasErrors) {
      await ImageService.remove(banner.imagePath)
      banner.imagePath = await ImageService.store(image, 'banners')
    }
    if (mobile && !mobile.hasErrors) {
      await ImageService.remove(banner.mobileImagePath)
      banner.mobileImagePath = await ImageService.store(mobile, 'banners')
    }
    await banner.save()
    await log(ctx, 'banner.update', { type: 'banner', id: banner.id })
    flashOk(ctx, 'Đã cập nhật banner')
    return ctx.response.redirect('/admin/banners')
  }

  async destroy(ctx: HttpContext) {
    const banner = await Banner.findOrFail(ctx.params.id)
    await banner.delete()
    await ImageService.remove(banner.imagePath)
    await ImageService.remove(banner.mobileImagePath)
    flashOk(ctx, 'Đã xoá banner')
    return ctx.response.redirect().back()
  }

  private attributes(data: Record<string, any>) {
    const t = (name: string) => (data[`${name}_vi`] ? { vi: data[`${name}_vi`], en: data[`${name}_en`] || data[`${name}_vi`] } : null)
    return {
      title: t('title') ?? { vi: '', en: '' },
      subtitle: t('subtitle'),
      ctaLabel: t('ctaLabel'),
      linkUrl: data.linkUrl || null,
      position: data.position,
      sortOrder: data.sortOrder ?? 0,
      startsAt: parseDateTime(data.startsAt),
      endsAt: parseDateTime(data.endsAt),
      isActive: Boolean(data.isActive),
    }
  }
}
