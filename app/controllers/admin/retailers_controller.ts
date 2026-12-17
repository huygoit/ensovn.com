import type { HttpContext } from '@adonisjs/core/http'
import Retailer from '#models/retailer'
import LocationService from '#services/location_service'
import { retailerValidator } from '#validators/admin'
import { flashOk } from '#controllers/admin/helpers'

export default class AdminRetailersController {
  async index({ inertia }: HttpContext) {
    const retailers = await Retailer.query().orderBy('sort_order')
    return inertia.render('admin/retailers/index', {
      retailers: retailers.map((r) => ({ id: r.id, name: r.name, type: r.type, address: r.address, phone: r.phone, isActive: r.isActive })),
    })
  }

  async create(ctx: HttpContext) {
    return ctx.inertia.render('admin/retailers/form', { retailer: null, provinces: LocationService.provinces() })
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(retailerValidator)
    await Retailer.create(this.attributes(data))
    flashOk(ctx, 'Đã thêm điểm bán')
    return ctx.response.redirect('/admin/retailers')
  }

  async edit(ctx: HttpContext) {
    const r = await Retailer.findOrFail(ctx.params.id)
    return ctx.inertia.render('admin/retailers/form', {
      provinces: LocationService.provinces(),
      retailer: { id: r.id, name: r.name, type: r.type, address: r.address, phone: r.phone, url: r.url, mapUrl: r.mapUrl, provinceCode: r.provinceCode, isActive: r.isActive, sortOrder: r.sortOrder },
    })
  }

  async update(ctx: HttpContext) {
    const retailer = await Retailer.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(retailerValidator)
    retailer.merge(this.attributes(data))
    await retailer.save()
    flashOk(ctx, 'Đã cập nhật điểm bán')
    return ctx.response.redirect('/admin/retailers')
  }

  async destroy(ctx: HttpContext) {
    await (await Retailer.findOrFail(ctx.params.id)).delete()
    flashOk(ctx, 'Đã xoá điểm bán')
    return ctx.response.redirect().back()
  }

  private attributes(data: Record<string, any>) {
    return {
      name: data.name,
      type: data.type,
      address: data.address || null,
      phone: data.phone || null,
      url: data.url || null,
      mapUrl: data.mapUrl || null,
      provinceCode: data.provinceCode ?? null,
      isActive: Boolean(data.isActive),
      sortOrder: data.sortOrder ?? 0,
    }
  }
}
