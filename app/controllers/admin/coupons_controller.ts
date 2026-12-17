import type { HttpContext } from '@adonisjs/core/http'
import { couponValidator } from '#validators/admin'
import Coupon from '#models/coupon'
import { flashOk, log, paginate, parseDateTime, vi } from '#controllers/admin/helpers'

export default class AdminCouponsController {
  async index(ctx: HttpContext) {
    const { data, meta } = await paginate(Coupon.query().orderBy('created_at', 'desc'), ctx)
    return ctx.inertia.render('admin/coupons/index', {
      coupons: data.map((c) => ({
        id: c.id,
        code: c.code,
        type: c.type,
        value: c.value,
        description: vi(c.description),
        usedCount: c.usedCount,
        usageLimit: c.usageLimit,
        isActive: c.isActive,
        isPublic: c.isPublic,
        endsAt: c.endsAt?.toISO()! ?? null,
      })),
      meta,
    })
  }

  async create(ctx: HttpContext) {
    return ctx.inertia.render('admin/coupons/form', { coupon: null })
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(couponValidator)
    const coupon = await Coupon.create(this.attributes(data))
    await log(ctx, 'coupon.create', { type: 'coupon', id: coupon.id })
    flashOk(ctx, 'Đã tạo mã giảm giá')
    return ctx.response.redirect('/admin/coupons')
  }

  async edit(ctx: HttpContext) {
    const c = await Coupon.findOrFail(ctx.params.id)
    return ctx.inertia.render('admin/coupons/form', {
      coupon: {
        id: c.id,
        code: c.code,
        description: c.description,
        type: c.type,
        value: c.value,
        maxDiscount: c.maxDiscount,
        minOrderAmount: c.minOrderAmount,
        usageLimit: c.usageLimit,
        usagePerCustomer: c.usagePerCustomer,
        startsAt: c.startsAt?.toFormat("yyyy-MM-dd'T'HH:mm") ?? '',
        endsAt: c.endsAt?.toFormat("yyyy-MM-dd'T'HH:mm") ?? '',
        isActive: c.isActive,
        isPublic: c.isPublic,
        usedCount: c.usedCount,
      },
    })
  }

  async update(ctx: HttpContext) {
    const coupon = await Coupon.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(couponValidator)
    coupon.merge(this.attributes(data))
    await coupon.save()
    await log(ctx, 'coupon.update', { type: 'coupon', id: coupon.id })
    flashOk(ctx, 'Đã cập nhật mã giảm giá')
    return ctx.response.redirect('/admin/coupons')
  }

  async destroy(ctx: HttpContext) {
    const coupon = await Coupon.findOrFail(ctx.params.id)
    coupon.isActive = false
    await coupon.save()
    await log(ctx, 'coupon.disable', { type: 'coupon', id: coupon.id })
    flashOk(ctx, 'Đã tắt mã giảm giá')
    return ctx.response.redirect().back()
  }

  private attributes(data: Awaited<ReturnType<typeof couponValidator.validate>>) {
    return {
      code: data.code.toUpperCase(),
      description: data.description_vi ? { vi: data.description_vi, en: data.description_en || data.description_vi } : null,
      type: data.type,
      value: data.value,
      maxDiscount: data.maxDiscount ?? null,
      minOrderAmount: data.minOrderAmount ?? 0,
      usageLimit: data.usageLimit ?? null,
      usagePerCustomer: data.usagePerCustomer ?? null,
      startsAt: parseDateTime(data.startsAt),
      endsAt: parseDateTime(data.endsAt),
      isActive: Boolean(data.isActive),
      isPublic: Boolean(data.isPublic),
    }
  }
}
