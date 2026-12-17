import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import ReturnRequest from '#models/return_request'
import OrderService from '#services/order_service'
import { returnStatusValidator } from '#validators/admin'
import { flashOk, log, paginate } from '#controllers/admin/helpers'

export default class AdminReturnsController {
  async index(ctx: HttpContext) {
    const status = ctx.request.input('status', '')
    const query = ReturnRequest.query().preload('order').orderBy('created_at', 'desc')
    if (status) query.where('status', status)
    const { data, meta } = await paginate(query, ctx)
    return ctx.inertia.render('admin/returns/index', {
      returns: data.map((r) => ({
        id: r.id,
        orderCode: r.order.code,
        reason: r.reason,
        description: r.description,
        status: r.status,
        refundAmount: r.refundAmount,
        images: r.images ?? [],
        createdAt: r.createdAt.toISO()!,
      })),
      meta,
      filters: { status },
    })
  }

  async update(ctx: HttpContext) {
    const request = await ReturnRequest.query().where('id', ctx.params.id).preload('order').firstOrFail()
    const data = await ctx.request.validateUsing(returnStatusValidator)
    request.merge({ status: data.status, adminNote: data.adminNote ?? null, refundAmount: data.refundAmount ?? null })
    await request.save()

    // Hoàn kho một lần khi chấp nhận đổi trả
    if (data.status === 'approved' && data.restock && request.order.status !== 'returned') {
      await db.transaction(async (trx) => {
        await OrderService.restock(trx, request.order)
        request.order.status = 'returned'
        await request.order.useTransaction(trx).save()
      })
    }
    await log(ctx, 'return.update', { type: 'return_request', id: request.id }, { status: data.status })
    flashOk(ctx, 'Đã cập nhật yêu cầu đổi trả')
    return ctx.response.redirect().back()
  }
}
