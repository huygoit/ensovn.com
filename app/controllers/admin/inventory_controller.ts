import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import ProductVariant from '#models/product_variant'
import InventoryLog from '#models/inventory_log'
import OrderService from '#services/order_service'
import { stockAdjustValidator } from '#validators/admin'
import { flashOk, log, paginate, vi } from '#controllers/admin/helpers'

export default class AdminInventoryController {
  async index(ctx: HttpContext) {
    const q = ctx.request.input('q', '')
    const query = ProductVariant.query().preload('product').orderBy('stock')
    if (q) query.where((b) => b.whereILike('sku', `%${q}%`).orWhereHas('product', (p) => p.whereRaw("unaccent(name->>'vi') ilike unaccent(?)", [`%${q}%`])))
    const { data, meta } = await paginate(query, ctx, 30)
    const logs = await InventoryLog.query().preload('variant', (v) => v.preload('product')).orderBy('created_at', 'desc').limit(15)
    return ctx.inertia.render('admin/inventory/index', {
      variants: data.map((v) => ({
        id: v.id,
        sku: v.sku,
        name: vi(v.product.name),
        label: vi(v.label),
        stock: v.stock,
        low: v.stock <= v.lowStockThreshold,
        threshold: v.lowStockThreshold,
      })),
      logs: logs.map((l) => ({ id: l.id, sku: l.variant.sku, name: vi(l.variant.product.name), change: l.change, stockAfter: l.stockAfter, reason: l.reason, note: l.note, createdAt: l.createdAt.toISO()! })),
      meta,
    })
  }

  async adjust(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(stockAdjustValidator)
    await db.transaction(async (trx) => {
      await OrderService.adjustStock(trx, data.variantId, data.change, 'adjust', { userId: ctx.auth.user!.id, note: data.note ?? undefined })
    })
    await log(ctx, 'inventory.adjust', { type: 'variant', id: data.variantId }, { change: data.change })
    flashOk(ctx, 'Đã điều chỉnh tồn kho')
    return ctx.response.redirect().back()
  }
}
