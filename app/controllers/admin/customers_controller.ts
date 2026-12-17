import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import User from '#models/user'
import Order from '#models/order'
import { flashOk, log, paginate } from '#controllers/admin/helpers'

export default class AdminCustomersController {
  async index(ctx: HttpContext) {
    const q = ctx.request.input('q', '')
    const query = User.query()
      .where('role', 'customer')
      .withCount('orders', (b) => b.as('ordersCount'))
      .orderBy('created_at', 'desc')
    if (q) query.where((b) => b.whereILike('full_name', `%${q}%`).orWhereILike('email', `%${q}%`).orWhereILike('phone', `%${q}%`))
    const { data, meta } = await paginate(query, ctx)

    const spent = await db.from('orders').whereIn('user_id', data.map((u) => u.id)).whereIn('status', ['pending', 'confirmed', 'shipping', 'delivered']).groupBy('user_id').select('user_id').sum('total as spent')
    const spentByUser = new Map(spent.map((r) => [Number(r.user_id), Number(r.spent)]))

    return ctx.inertia.render('admin/customers/index', {
      customers: data.map((u) => ({
        id: u.id,
        fullName: u.fullName,
        email: u.email,
        phone: u.phone,
        isBlocked: u.isBlocked,
        orders: Number(u.$extras.ordersCount),
        spent: spentByUser.get(u.id) ?? 0,
        createdAt: u.createdAt.toISO()!,
      })),
      meta,
    })
  }

  async show(ctx: HttpContext) {
    const user = await User.query().where('id', ctx.params.id).preload('addresses').firstOrFail()
    const orders = await Order.query().where('user_id', user.id).orderBy('created_at', 'desc').limit(50)
    const failed = await Order.query().where('phone', user.phone ?? '').where('status', 'failed_delivery').count('* as total')
    return ctx.inertia.render('admin/customers/show', {
      customer: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        isBlocked: user.isBlocked,
        marketingOptIn: user.marketingOptIn,
        emailVerified: Boolean(user.emailVerifiedAt),
        createdAt: user.createdAt.toISO()!,
        lastLoginAt: user.lastLoginAt?.toISO()! ?? null,
        failedDeliveries: Number(failed[0].$extras.total),
        addresses: user.addresses.map((a) => ({ id: a.id, fullName: a.fullName, phone: a.phone, line: a.addressLine, provinceCode: a.provinceCode, wardCode: a.wardCode, isDefault: a.isDefault })),
        orders: orders.map((o) => ({ code: o.code, total: o.total, status: o.status, createdAt: o.createdAt.toISO()! })),
      },
    })
  }

  async update(ctx: HttpContext) {
    const user = await User.query().where('id', ctx.params.id).where('role', 'customer').firstOrFail()
    user.isBlocked = ctx.request.input('isBlocked') === '1' || ctx.request.input('isBlocked') === true
    await user.save()
    await log(ctx, user.isBlocked ? 'customer.block' : 'customer.unblock', { type: 'user', id: user.id })
    flashOk(ctx, user.isBlocked ? 'Đã chặn khách hàng' : 'Đã bỏ chặn khách hàng')
    return ctx.response.redirect().back()
  }
}
