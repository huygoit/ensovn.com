import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import vine from '@vinejs/vine'
import Order from '#models/order'
import OrderItem from '#models/order_item'
import ReturnRequest from '#models/return_request'
import ProductVariant from '#models/product_variant'
import BusinessError from '#exceptions/business_error'
import OrderService from '#services/order_service'
import OrderAccess from '#services/order_access'
import PaymentService from '#services/payment_service'
import CartService from '#services/cart_service'
import SettingsService from '#services/settings_service'
import ImageService from '#services/image_service'
import MailService from '#services/mail_service'
import { returnRequestValidator, trackOrderValidator } from '#validators/store'

const cancelValidator = vine.create({ reason: vine.string().trim().maxLength(255).optional() })

export default class OrdersController {
  async thankYou(ctx: HttpContext) {
    const order = await this.findAccessible(ctx)
    return ctx.inertia.render('orders/thank_you', { order: await OrderService.present(order) })
  }

  async track({ inertia, request }: HttpContext) {
    return inertia.render('orders/track', { code: String(request.input('code', '')).slice(0, 20) })
  }

  async lookup(ctx: HttpContext) {
    const { code, phone } = await ctx.request.validateUsing(trackOrderValidator)
    const order = await Order.query().where('code', code).where('phone', phone.replace(/^\+84/, '0')).first()
    if (!order) throw new BusinessError('order.notFound')
    OrderAccess.grant(ctx, order.code)
    return ctx.response.redirect(`/${ctx.i18n.locale}/orders/${order.code}`)
  }

  async show(ctx: HttpContext) {
    const order = await this.findAccessible(ctx)
    const checkout = await SettingsService.get('checkout')
    const returnable =
      order.status === 'delivered' && order.deliveredAt !== null && order.deliveredAt.plus({ days: checkout.returnWindowDays }) > DateTime.now()
    const hasReturn = await ReturnRequest.query().where('order_id', order.id).first()
    return ctx.inertia.render('orders/show', {
      order: { ...(await OrderService.present(order)), canReturn: returnable && !hasReturn, returnStatus: hasReturn?.status ?? null },
      paymentMinutes: order.paymentExpiresAt ? Math.max(0, Math.round(order.paymentExpiresAt.diffNow('minutes').minutes)) : null,
    })
  }

  async cancel(ctx: HttpContext) {
    const order = await this.findAccessible(ctx)
    const { reason } = await ctx.request.validateUsing(cancelValidator)
    if (!order.canCustomerCancel) throw new BusinessError('order.invalidTransition')
    await OrderService.changeStatus(order, 'cancelled', { type: 'customer', id: ctx.auth.user?.id }, reason ?? null)
    await MailService.orderStatusChanged(order)
    ctx.session.flash('success', ctx.i18n.t('messages.order.cancelled'))
    return ctx.response.redirect().back()
  }

  async pay(ctx: HttpContext) {
    const order = await this.findAccessible(ctx)
    if (order.paymentMethod !== 'vnpay' || order.paymentStatus === 'paid' || order.status !== 'pending') {
      throw new BusinessError('order.invalidTransition')
    }
    return ctx.inertia.location(await PaymentService.vnpayUrl(ctx, order))
  }

  /**
   * Mua lại: thêm các sản phẩm còn bán của đơn cũ vào giỏ
   */
  async reorder(ctx: HttpContext) {
    const order = await this.findAccessible(ctx)
    const items = await OrderItem.query().where('order_id', order.id)
    const cart = await CartService.currentOrCreate(ctx)
    for (const item of items) {
      if (!item.variantId) continue
      const variant = await ProductVariant.query().where('id', item.variantId).where('is_active', true).first()
      if (variant) await CartService.setQuantity(cart, variant.id, item.quantity, true)
    }
    return ctx.response.redirect(`/${ctx.i18n.locale}/cart`)
  }

  async requestReturn(ctx: HttpContext) {
    const order = await this.findAccessible(ctx)
    const payload = await ctx.request.validateUsing(returnRequestValidator)
    const checkout = await SettingsService.get('checkout')
    const inWindow = order.deliveredAt && order.deliveredAt.plus({ days: checkout.returnWindowDays }) > DateTime.now()
    if (order.status !== 'delivered' || !inWindow) throw new BusinessError('order.invalidTransition')
    if (await ReturnRequest.query().where('order_id', order.id).first()) throw new BusinessError('order.invalidTransition')

    const images: string[] = []
    for (const file of payload.images ?? []) images.push(await ImageService.store(file, 'returns'))
    await ReturnRequest.create({ orderId: order.id, reason: payload.reason, description: payload.description, images, status: 'pending' })
    await MailService.staffNotice(`Yêu cầu đổi trả đơn ${order.code}`, [`Lý do: ${payload.reason}`, payload.description])
    ctx.session.flash('success', ctx.i18n.t('messages.order.returnSubmitted'))
    return ctx.response.redirect().back()
  }

  private async findAccessible(ctx: HttpContext) {
    const order = await Order.findByOrFail('code', String(ctx.params.code).toUpperCase())
    if (!OrderAccess.allowed(ctx, order)) throw new BusinessError('order.notFound')
    return order
  }
}
