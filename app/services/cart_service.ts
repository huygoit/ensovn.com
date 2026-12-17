import { DateTime } from 'luxon'
import type { HttpContext } from '@adonisjs/core/http'
import Cart from '#models/cart'
import CartItem from '#models/cart_item'
import ProductVariant from '#models/product_variant'
import Product from '#models/product'
import CatalogService, { imageUrl, type FlashPrice } from '#services/catalog_service'
import CouponService from '#services/coupon_service'
import SettingsService from '#services/settings_service'
import { tr } from '#services/i18n_helpers'

const COOKIE = 'cart'
const MAX_QUANTITY = 99

export type CartLine = {
  id: number
  variantId: number
  productId: number
  slug: string
  name: string
  variantLabel: string | null
  image: string | null
  unitPrice: number
  regularPrice: number
  quantity: number
  flashQuantity: number
  flashSaleItemId: number | null
  lineTotal: number
  available: number
}

export type CartSummary = Awaited<ReturnType<typeof CartService.summarize>>

export default class CartService {
  /**
   * Lấy giỏ hàng hiện tại theo tài khoản hoặc cookie, không tự tạo mới
   */
  static async current(ctx: HttpContext) {
    const user = ctx.auth?.user
    if (user) {
      const cart = await Cart.query().where('user_id', user.id).whereNull('converted_at').first()
      if (cart) return cart
    }
    const id = ctx.request.encryptedCookie(COOKIE)
    if (typeof id !== 'string') return null
    return Cart.query().where('id', id).whereNull('converted_at').whereNull('user_id').first()
  }

  static async currentOrCreate(ctx: HttpContext) {
    const existing = await this.current(ctx)
    if (existing) return existing
    const cart = await Cart.create({
      userId: ctx.auth?.user?.id ?? null,
      locale: ctx.i18n.locale,
    })
    ctx.response.encryptedCookie(COOKIE, cart.id, { maxAge: '60d', httpOnly: true, sameSite: 'lax' })
    return cart
  }

  /**
   * Gộp giỏ của khách vãng lai vào giỏ của tài khoản khi đăng nhập
   */
  static async mergeGuestCart(ctx: HttpContext, userId: number) {
    const id = ctx.request.encryptedCookie(COOKIE)
    if (typeof id !== 'string') return
    const guest = await Cart.query().where('id', id).whereNull('user_id').whereNull('converted_at').preload('items').first()
    if (!guest) return

    const userCart = await Cart.query().where('user_id', userId).whereNull('converted_at').first()
    if (!userCart) {
      guest.userId = userId
      await guest.save()
      return
    }
    for (const item of guest.items) {
      await this.setQuantity(userCart, item.variantId, item.quantity, true)
    }
    await guest.delete()
  }

  static async setQuantity(cart: Cart, variantId: number, quantity: number, increment = false) {
    const existing = await CartItem.query().where('cart_id', cart.id).where('variant_id', variantId).first()
    const next = Math.min(MAX_QUANTITY, (increment ? (existing?.quantity ?? 0) : 0) + quantity)

    if (next <= 0) {
      await existing?.delete()
    } else if (existing) {
      existing.quantity = next
      await existing.save()
    } else {
      await CartItem.create({ cartId: cart.id, variantId, quantity: next })
    }
    // Cập nhật thời điểm hoạt động để tính giỏ hàng bị bỏ quên
    await cart.merge({ reminderSentAt: null, updatedAt: DateTime.now() }).save()
  }

  /**
   * Tính giá từng dòng, áp dụng flash sale theo giới hạn mỗi đơn và số suất còn lại
   */
  static priceLine(regular: number, quantity: number, flash?: FlashPrice) {
    if (!flash) return { unitPrice: regular, flashQuantity: 0, lineTotal: regular * quantity }
    const allowance = Math.min(flash.perOrderLimit, flash.quantityLimit - flash.soldCount)
    const flashQuantity = Math.max(0, Math.min(quantity, allowance))
    return {
      unitPrice: flashQuantity > 0 ? flash.salePrice : regular,
      flashQuantity,
      lineTotal: flashQuantity * flash.salePrice + (quantity - flashQuantity) * regular,
    }
  }

  static async lines(cart: Cart | null, locale: string): Promise<CartLine[]> {
    if (!cart) return []
    const items = await CartItem.query().where('cart_id', cart.id).orderBy('created_at')
    if (!items.length) return []

    const variants = await ProductVariant.query().whereIn('id', items.map((i) => i.variantId))
    const products = await CatalogService.cardQuery().whereIn('id', [...new Set(variants.map((v) => v.productId))])
    const productMap = new Map<number, Product>(products.map((p) => [p.id, p]))
    const flash = await CatalogService.flashPrices(variants.map((v) => v.id))

    const lines: CartLine[] = []
    for (const item of items) {
      const variant = variants.find((v) => v.id === item.variantId)
      const product = variant && productMap.get(variant.productId)
      if (!variant || !product || !variant.isActive) continue

      const flashPrice = flash.get(variant.id)
      const priced = this.priceLine(variant.price, item.quantity, flashPrice)
      lines.push({
        id: item.id,
        variantId: variant.id,
        productId: product.id,
        slug: tr(product.slug, locale),
        name: tr(product.name, locale),
        variantLabel: product.variants.length > 1 ? tr(variant.label, locale) : null,
        image: imageUrl(product.images[0]?.path, 400),
        regularPrice: variant.price,
        quantity: item.quantity,
        flashSaleItemId: priced.flashQuantity > 0 ? flashPrice!.flashSaleItemId : null,
        available: CatalogService.availableStock(product, variant),
        ...priced,
      })
    }
    return lines
  }

  static async shippingFee(subtotalAfterDiscount: number, provinceCode?: number | null) {
    const shipping = await SettingsService.get('shipping')
    if (subtotalAfterDiscount >= shipping.freeShippingThreshold) return 0
    if (provinceCode && shipping.provinceFees[String(provinceCode)] !== undefined) {
      return shipping.provinceFees[String(provinceCode)]
    }
    return shipping.defaultFee
  }

  static async summarize(
    cart: Cart | null,
    locale: string,
    options: { provinceCode?: number | null; email?: string | null; phone?: string | null } = {}
  ) {
    const lines = await this.lines(cart, locale)
    const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0)
    const shipping = await SettingsService.get('shipping')

    let discount = 0
    let freeShipping = false
    let coupon: { code: string; description: string } | null = null
    let couponError: { key: string; data?: Record<string, number> } | null = null

    if (cart?.couponCode && lines.length) {
      const result = await CouponService.apply(cart.couponCode, { subtotal, ...options })
      if (result.ok) {
        discount = result.discount
        freeShipping = result.freeShipping
        coupon = { code: result.coupon.code, description: tr(result.coupon.description, locale) }
      } else {
        couponError = { key: result.error, data: result.data }
      }
    }

    const afterDiscount = subtotal - discount
    const shippingFee = lines.length && !freeShipping ? await this.shippingFee(afterDiscount, options.provinceCode) : 0

    return {
      lines,
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      subtotal,
      discount,
      shippingFee,
      total: afterDiscount + shippingFee,
      coupon,
      couponError,
      freeShippingThreshold: shipping.freeShippingThreshold,
      freeShippingRemaining: Math.max(0, shipping.freeShippingThreshold - afterDiscount),
    }
  }

  static async count(cart: Cart | null) {
    if (!cart) return 0
    const result = await CartItem.query().where('cart_id', cart.id).sum('quantity as total')
    return Number(result[0].$extras.total ?? 0)
  }
}
