import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import FlashSale from '#models/flash_sale'
import FlashSaleItem from '#models/flash_sale_item'
import ProductVariant from '#models/product_variant'
import { flashSaleValidator } from '#validators/admin'
import { flashOk, log, parseDateTime, vi } from '#controllers/admin/helpers'

export default class AdminFlashSalesController {
  async index({ inertia }: HttpContext) {
    const sales = await FlashSale.query().orderBy('starts_at', 'desc').withCount('items')
    return inertia.render('admin/flash_sales/index', {
      sales: sales.map((s) => ({
        id: s.id,
        name: vi(s.name),
        startsAt: s.startsAt.toISO()!,
        endsAt: s.endsAt.toISO()!,
        isActive: s.isActive,
        items: Number(s.$extras.items_count),
      })),
    })
  }

  async create(ctx: HttpContext) {
    return ctx.inertia.render('admin/flash_sales/form', { sale: null, ...(await this.options()) })
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(flashSaleValidator)
    const sale = await db.transaction(async (trx) => {
      const created = await FlashSale.create(this.attributes(data), { client: trx })
      await this.syncItems(created, data.items, trx)
      return created
    })
    await log(ctx, 'flash_sale.create', { type: 'flash_sale', id: sale.id })
    flashOk(ctx, 'Đã tạo flash sale')
    return ctx.response.redirect('/admin/flash-sales')
  }

  async edit(ctx: HttpContext) {
    const sale = await FlashSale.query().where('id', ctx.params.id).preload('items').firstOrFail()
    return ctx.inertia.render('admin/flash_sales/form', {
      ...(await this.options()),
      sale: {
        id: sale.id,
        name: sale.name,
        startsAt: sale.startsAt.toFormat("yyyy-MM-dd'T'HH:mm"),
        endsAt: sale.endsAt.toFormat("yyyy-MM-dd'T'HH:mm"),
        isActive: sale.isActive,
        items: sale.items.map((i) => ({ variantId: i.variantId, salePrice: i.salePrice, quantityLimit: i.quantityLimit, soldCount: i.soldCount, perOrderLimit: i.perOrderLimit })),
      },
    })
  }

  async update(ctx: HttpContext) {
    const sale = await FlashSale.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(flashSaleValidator)
    await db.transaction(async (trx) => {
      sale.useTransaction(trx).merge(this.attributes(data))
      await sale.save()
      await this.syncItems(sale, data.items, trx)
    })
    await log(ctx, 'flash_sale.update', { type: 'flash_sale', id: sale.id })
    flashOk(ctx, 'Đã cập nhật flash sale')
    return ctx.response.redirect('/admin/flash-sales')
  }

  async destroy(ctx: HttpContext) {
    const sale = await FlashSale.findOrFail(ctx.params.id)
    sale.isActive = false
    await sale.save()
    flashOk(ctx, 'Đã tắt flash sale')
    return ctx.response.redirect().back()
  }

  private async options() {
    const variants = await ProductVariant.query().where('is_active', true).preload('product').orderBy('product_id')
    return { variants: variants.map((v) => ({ id: v.id, name: `${vi(v.product.name)} · ${vi(v.label)}`, price: v.price })) }
  }

  private attributes(data: { name_vi: string; name_en?: string | null; startsAt: string; endsAt: string; isActive?: boolean }) {
    return {
      name: { vi: data.name_vi, en: data.name_en || data.name_vi },
      startsAt: parseDateTime(data.startsAt)!,
      endsAt: parseDateTime(data.endsAt)!,
      isActive: Boolean(data.isActive),
    }
  }

  private async syncItems(sale: FlashSale, items: { variantId: number; salePrice: number; quantityLimit: number; perOrderLimit: number }[], trx: Parameters<FlashSale['useTransaction']>[0]) {
    const existing = await FlashSaleItem.query({ client: trx }).where('flash_sale_id', sale.id)
    const kept = new Set<number>()
    for (const input of items) {
      const found = existing.find((e) => e.variantId === input.variantId)
      if (found) {
        found.useTransaction(trx).merge({ salePrice: input.salePrice, quantityLimit: input.quantityLimit, perOrderLimit: input.perOrderLimit })
        await found.save()
        kept.add(found.id)
      } else {
        const created = await FlashSaleItem.create({ flashSaleId: sale.id, ...input, soldCount: 0 }, { client: trx })
        kept.add(created.id)
      }
    }
    await FlashSaleItem.query({ client: trx }).where('flash_sale_id', sale.id).whereNotIn('id', [...kept]).delete()
  }
}
