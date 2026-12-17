import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import Order, { ORDER_TRANSITIONS, type OrderStatus } from '#models/order'
import User from '#models/user'
import OrderService from '#services/order_service'
import MailService from '#services/mail_service'
import { adminNoteValidator, bulkStatusValidator, orderStatusValidator } from '#validators/admin'
import { flashOk, log, paginate } from '#controllers/admin/helpers'
import SettingsService from '#services/settings_service'
import BusinessError from '#exceptions/business_error'

export default class AdminOrdersController {
  async index(ctx: HttpContext) {
    const { q = '', status = '', payment = '', from = '', to = '' } = ctx.request.qs()
    const query = Order.query().orderBy('created_at', 'desc')
    if (status) query.where('status', status)
    if (payment) query.where('payment_status', payment)
    if (q) query.where((b) => b.whereILike('code', `%${q}%`).orWhereILike('phone', `%${q}%`).orWhereILike('customer_name', `%${q}%`).orWhereILike('email', `%${q}%`))
    if (from) query.where('created_at', '>=', DateTime.fromISO(from).startOf('day').toSQL()!)
    if (to) query.where('created_at', '<=', DateTime.fromISO(to).endOf('day').toSQL()!)

    const { data, meta } = await paginate(query, ctx)
    return ctx.inertia.render('admin/orders/index', {
      orders: data.map((o) => ({
        code: o.code,
        customerName: o.customerName,
        phone: o.phone,
        total: o.total,
        status: o.status,
        paymentMethod: o.paymentMethod,
        paymentStatus: o.paymentStatus,
        createdAt: o.createdAt.toISO()!,
      })),
      meta,
      filters: { q, status, payment, from, to },
    })
  }

  async show(ctx: HttpContext) {
    const order = await Order.query()
      .where('code', ctx.params.code)
      .preload('items')
      .preload('histories', (q) => q.orderBy('created_at'))
      .preload('transactions')
      .preload('returnRequests')
      .firstOrFail()
    const actorIds = [...new Set(order.histories.map((h) => h.actorId).filter(Boolean))] as number[]
    const actors = actorIds.length ? await User.query().whereIn('id', actorIds) : []
    const actorName = new Map(actors.map((u) => [u.id, u.fullName ?? u.email]))

    return ctx.inertia.render('admin/orders/show', {
      order: {
        ...(await OrderService.present(order)),
        adminNote: order.adminNote,
        shippingCarrier: order.shippingCarrier,
        vatAddress: order.vatAddress,
        vatEmail: order.vatEmail,
        ipAddress: order.ipAddress,
        utmSource: order.utmSource,
        utmMedium: order.utmMedium,
        utmCampaign: order.utmCampaign,
        userId: order.userId,
        nextStatuses: ORDER_TRANSITIONS[order.status as OrderStatus] ?? [],
        items: order.items.map((i) => ({ name: i.productName, variantLabel: i.variantLabel, sku: i.sku, quantity: i.quantity, unitPrice: i.unitPrice, lineTotal: i.lineTotal })),
        histories: order.histories.map((h) => ({
          status: h.toStatus,
          from: h.fromStatus,
          note: h.note,
          actor: h.actorType === 'staff' ? (actorName.get(h.actorId ?? 0) ?? 'Nhân viên') : h.actorType === 'system' ? 'Hệ thống' : 'Khách hàng',
          createdAt: h.createdAt.toISO()!,
        })),
        transactions: order.transactions.map((t) => ({ txnRef: t.txnRef, amount: t.amount, status: t.status, createdAt: t.createdAt.toISO()! })),
        returns: order.returnRequests.map((r) => ({ id: r.id, reason: r.reason, status: r.status, createdAt: r.createdAt.toISO()! })),
      },
    })
  }

  async print(ctx: HttpContext) {
    const order = await Order.query().where('code', ctx.params.code).preload('items').firstOrFail()
    const store = await SettingsService.get('store')
    return ctx.inertia.render('admin/orders/print', {
      order: {
        code: order.code,
        customerName: order.customerName,
        phone: order.phone,
        address: `${order.addressLine}, ${order.wardName}, ${order.provinceName}`,
        note: order.note,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        total: order.total,
        shippingFee: order.shippingFee,
        createdAt: order.createdAt.toISO()!,
        items: order.items.map((i) => ({ name: i.productName, variantLabel: i.variantLabel, quantity: i.quantity, lineTotal: i.lineTotal })),
        store: { companyName: store.companyName, phone: store.phone, address: store.address },
      },
    })
  }

  async updateStatus(ctx: HttpContext) {
    const order = await Order.findByOrFail('code', ctx.params.code)
    const data = await ctx.request.validateUsing(orderStatusValidator)
    await this.apply(ctx, order, data.status as OrderStatus, data)
    flashOk(ctx, 'Đã cập nhật trạng thái đơn hàng')
    return ctx.response.redirect().back()
  }

  async bulkStatus(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(bulkStatusValidator)
    const orders = await Order.query().whereIn('code', data.codes)
    let done = 0
    for (const order of orders) {
      try {
        await this.apply(ctx, order, data.status as OrderStatus, { note: data.note })
        done++
      } catch (error) {
        if (!(error instanceof BusinessError)) throw error
      }
    }
    flashOk(ctx, `Đã cập nhật ${done}/${orders.length} đơn`)
    return ctx.response.redirect().back()
  }

  async updateNote(ctx: HttpContext) {
    const order = await Order.findByOrFail('code', ctx.params.code)
    const data = await ctx.request.validateUsing(adminNoteValidator)
    order.adminNote = data.adminNote ?? null
    await order.save()
    flashOk(ctx, 'Đã lưu ghi chú')
    return ctx.response.redirect().back()
  }

  async export(ctx: HttpContext) {
    const orders = await Order.query().preload('items').orderBy('created_at', 'desc').limit(5000)
    const header = ['Mã đơn', 'Ngày', 'Khách', 'Điện thoại', 'Email', 'Địa chỉ', 'Sản phẩm', 'Tạm tính', 'Phí ship', 'Giảm giá', 'Tổng', 'Thanh toán', 'Trạng thái', 'Mã vận đơn']
    const rows = orders.map((o) => [
      o.code,
      o.createdAt.toFormat('dd/MM/yyyy HH:mm'),
      o.customerName,
      o.phone,
      o.email,
      `${o.addressLine}, ${o.wardName}, ${o.provinceName}`,
      o.items.map((i) => `${i.productName} x${i.quantity}`).join('; '),
      o.subtotal,
      o.shippingFee,
      o.discount,
      o.total,
      o.paymentMethod,
      o.status,
      o.trackingCode ?? '',
    ])
    const csv = [header, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n')
    ctx.response.header('Content-Type', 'text/csv; charset=utf-8')
    ctx.response.header('Content-Disposition', 'attachment; filename="don-hang.csv"')
    return ctx.response.send(`\uFEFF${csv}`)
  }

  private async apply(ctx: HttpContext, order: Order, status: OrderStatus, data: { note?: string | null; shippingCarrier?: string | null; trackingCode?: string | null }) {
    if (data.shippingCarrier !== undefined || data.trackingCode !== undefined) {
      order.merge({ shippingCarrier: data.shippingCarrier ?? order.shippingCarrier, trackingCode: data.trackingCode ?? order.trackingCode })
      await order.save()
    }
    await OrderService.changeStatus(order, status, { type: 'staff', id: ctx.auth.user!.id }, data.note)
    await MailService.orderStatusChanged(order)
    await log(ctx, 'order.status', { type: 'order', id: order.id }, { to: status })
  }
}
