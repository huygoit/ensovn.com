import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import db from '@adonisjs/lucid/services/db'
import Order from '#models/order'
import ProductVariant from '#models/product_variant'
import ReturnRequest from '#models/return_request'
import Review from '#models/review'
import ProductQuestion from '#models/product_question'
import Lead from '#models/lead'
import { vi } from '#controllers/admin/helpers'

const DONE = ['pending', 'confirmed', 'shipping', 'delivered', 'returned', 'failed_delivery']

export default class DashboardController {
  async index({ inertia }: HttpContext) {
    const now = DateTime.now()
    const startOfDay = now.startOf('day').toSQL()
    const startOfMonth = now.startOf('month').toSQL()
    const from = now.minus({ days: 29 }).startOf('day').toSQL()

    const [revenueRow, todayRow, monthRow] = await Promise.all([
      db.from('orders').whereIn('status', DONE).select(db.raw('coalesce(sum(total),0) as revenue'), db.raw('count(*) as orders')),
      db.from('orders').where('created_at', '>=', startOfDay!).select(db.raw('coalesce(sum(total),0) as revenue'), db.raw('count(*) as orders')),
      db.from('orders').where('created_at', '>=', startOfMonth!).whereIn('status', DONE).select(db.raw('coalesce(sum(total),0) as revenue'), db.raw('count(*) as orders')),
    ])

    const [pendingOrders, pendingReturns, pendingReviews, pendingQuestions, newLeads] = await Promise.all([
      Order.query().where('status', 'pending').count('* as qty'),
      ReturnRequest.query().where('status', 'pending').count('* as qty'),
      Review.query().where('status', 'pending').count('* as qty'),
      ProductQuestion.query().where('status', 'pending').count('* as qty'),
      Lead.query().where('status', 'new').count('* as qty'),
    ])
    // Không dùng alias "total": cột total của đơn hàng nuốt giá trị đếm
    const count = (rows: { $extras: { qty: string } }[]) => Number(rows[0]?.$extras.qty ?? 0)

    const lowStock = await ProductVariant.query()
      .where('is_active', true)
      .whereRaw('stock <= low_stock_threshold')
      .preload('product')
      .orderBy('stock')
      .limit(8)

    const recentOrders = await Order.query().orderBy('created_at', 'desc').limit(8)

    const series = await db
      .from('orders')
      .where('created_at', '>=', from!)
      .whereIn('status', DONE)
      .select(db.raw("to_char(created_at at time zone 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD') as day"))
      .select(db.raw('coalesce(sum(total),0) as revenue'), db.raw('count(*) as orders'))
      .groupBy('day')
      .orderBy('day')
    const byDay = new Map(series.map((r) => [r.day as string, { revenue: Number(r.revenue), orders: Number(r.orders) }]))
    const chart = Array.from({ length: 30 }, (_, i) => {
      const day = now.minus({ days: 29 - i }).toFormat('yyyy-MM-dd')
      return { day, ...(byDay.get(day) ?? { revenue: 0, orders: 0 }) }
    })

    const topProducts = await db
      .from('order_items')
      .join('orders', 'orders.id', 'order_items.order_id')
      .whereIn('orders.status', DONE)
      .where('orders.created_at', '>=', startOfMonth!)
      .select('order_items.product_name as name')
      .select(db.raw('sum(order_items.quantity) as quantity'), db.raw('sum(order_items.line_total) as revenue'))
      .groupBy('order_items.product_name')
      .orderBy('revenue', 'desc')
      .limit(5)

    return inertia.render('admin/dashboard', {
      stats: {
        revenue: Number(revenueRow[0].revenue),
        orders: Number(revenueRow[0].orders),
        todayRevenue: Number(todayRow[0].revenue),
        todayOrders: Number(todayRow[0].orders),
        monthRevenue: Number(monthRow[0].revenue),
        monthOrders: Number(monthRow[0].orders),
      },
      todos: {
        pendingOrders: count(pendingOrders as never),
        pendingReturns: count(pendingReturns as never),
        pendingReviews: count(pendingReviews as never),
        pendingQuestions: count(pendingQuestions as never),
        newLeads: count(newLeads as never),
      },
      lowStock: lowStock.map((v) => ({
        id: v.id,
        sku: v.sku,
        name: vi(v.product.name),
        label: vi(v.label),
        stock: v.stock,
        productId: v.productId,
      })),
      recentOrders: recentOrders.map((o) => ({
        code: o.code,
        customerName: o.customerName,
        total: o.total,
        status: o.status,
        paymentStatus: o.paymentStatus,
        createdAt: o.createdAt.toISO()!,
      })),
      chart,
      topProducts: topProducts.map((r) => ({ name: r.name as string, quantity: Number(r.quantity), revenue: Number(r.revenue) })),
    })
  }
}
