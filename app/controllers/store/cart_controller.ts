import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import ProductVariant from '#models/product_variant'
import CartItem from '#models/cart_item'
import Coupon from '#models/coupon'
import BusinessError from '#exceptions/business_error'
import CartService from '#services/cart_service'
import CatalogService from '#services/catalog_service'
import CouponService from '#services/coupon_service'
import { presentCoupon } from '#services/presenters'
import { tr } from '#services/i18n_helpers'
import { cartItemValidator, cartQuantityValidator, couponValidator } from '#validators/store'

export default class CartController {
  async show(ctx: HttpContext) {
    const { inertia, i18n } = ctx
    const cart = await CartService.current(ctx)
    const now = DateTime.now().toSQL()!
    const coupons = await Coupon.query()
      .where('is_active', true)
      .where('is_public', true)
      .where((q) => q.whereNull('ends_at').orWhere('ends_at', '>', now))
      .where((q) => q.whereNull('starts_at').orWhere('starts_at', '<=', now))
      .orderBy('min_order_amount')

    return inertia.render('cart', {
      summary: await CartService.summarize(cart, i18n.locale),
      coupons: coupons.filter((c) => c.usageLimit === null || c.usedCount < c.usageLimit).map((c) => presentCoupon(c, i18n.locale)),
    })
  }

  async addItem(ctx: HttpContext) {
    const { variantId, quantity, buyNow } = await ctx.request.validateUsing(cartItemValidator)
    const variant = await ProductVariant.query().where('id', variantId).where('is_active', true).firstOrFail()
    const product = await CatalogService.cardQuery().where('id', variant.productId).firstOrFail()
    const loaded = product.variants.find((v) => v.id === variant.id)!

    const cart = await CartService.currentOrCreate(ctx)
    const existing = await CartItem.query().where('cart_id', cart.id).where('variant_id', variant.id).first()
    const available = CatalogService.availableStock(product, loaded)
    if ((existing?.quantity ?? 0) + quantity > available) {
      throw new BusinessError('cart.outOfStock', { name: tr(product.name, ctx.i18n.locale) })
    }

    await CartService.setQuantity(cart, variant.id, quantity, true)
    if (buyNow) return ctx.response.redirect(`/${ctx.i18n.locale}/checkout`)
    ctx.session.flash('openCart', true)
    return ctx.response.redirect().back()
  }

  async updateItem(ctx: HttpContext) {
    const { quantity } = await ctx.request.validateUsing(cartQuantityValidator)
    const item = await this.findItem(ctx)
    const variant = await ProductVariant.findOrFail(item.variantId)
    const product = await CatalogService.cardQuery().where('id', variant.productId).firstOrFail()
    const available = CatalogService.availableStock(product, product.variants.find((v) => v.id === variant.id) ?? variant)
    const cart = (await CartService.current(ctx))!
    await CartService.setQuantity(cart, item.variantId, Math.min(quantity, available))
    return ctx.response.redirect().back()
  }

  async removeItem(ctx: HttpContext) {
    const item = await this.findItem(ctx)
    await item.delete()
    return ctx.response.redirect().back()
  }

  async applyCoupon(ctx: HttpContext) {
    const { code } = await ctx.request.validateUsing(couponValidator)
    const cart = await CartService.currentOrCreate(ctx)
    const summary = await CartService.summarize(cart, ctx.i18n.locale)
    const result = await CouponService.apply(code, { subtotal: summary.subtotal, email: ctx.auth.user?.email })
    if (!result.ok) throw new BusinessError(result.error, result.data)

    cart.couponCode = result.coupon.code
    await cart.save()
    ctx.session.flash('success', ctx.i18n.t('messages.cart.couponApplied', { code: result.coupon.code }))
    return ctx.response.redirect().back()
  }

  async removeCoupon(ctx: HttpContext) {
    const cart = await CartService.current(ctx)
    if (cart) {
      cart.couponCode = null
      await cart.save()
    }
    return ctx.response.redirect().back()
  }

  private async findItem(ctx: HttpContext) {
    const cart = await CartService.current(ctx)
    if (!cart) throw new BusinessError('cart.empty')
    return CartItem.query().where('cart_id', cart.id).where('id', ctx.params.id).firstOrFail()
  }
}
