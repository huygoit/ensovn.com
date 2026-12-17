import { randomInt } from 'node:crypto'
import { DateTime } from 'luxon'
import db from '@adonisjs/lucid/services/db'
import type { TransactionClientContract } from '@adonisjs/lucid/types/database'
import Cart from '#models/cart'
import CartItem from '#models/cart_item'
import Order, { ORDER_TRANSITIONS, type OrderStatus } from '#models/order'
import OrderItem from '#models/order_item'
import OrderStatusHistory from '#models/order_status_history'
import ProductVariant from '#models/product_variant'
import Product from '#models/product'
import BundleItem from '#models/bundle_item'
import Coupon from '#models/coupon'
import CouponUsage from '#models/coupon_usage'
import InventoryLog from '#models/inventory_log'
import BlockedPhone from '#models/blocked_phone'
import CareReminder from '#models/care_reminder'
import BusinessError from '#exceptions/business_error'
import CartService from '#services/cart_service'
import CouponService from '#services/coupon_service'
import SettingsService from '#services/settings_service'
import LocationService from '#services/location_service'

export type Actor = { type: 'customer' | 'staff' | 'system'; id?: number | null }

export type PlaceOrderInput = {
  customerName: string
  email: string
  phone: string
  provinceCode: number
  wardCode: number
  addressLine: string
  note?: string | null
  paymentMethod: 'cod' | 'vnpay'
  vat?: { companyName: string; taxCode: string; address: string; email: string } | null
  utm?: { source?: string; medium?: string; campaign?: string; referrer?: string } | null
  ipAddress?: string | null
  userId?: number | null
  locale: string
}

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export default class OrderService {
  static generateCode() {
    const date = DateTime.now().toFormat('yyMMdd')
    let suffix = ''
    for (let i = 0; i < 5; i++) suffix += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]
    return `EN${date}${suffix}`
  }

  /**
   * Kiểm tra số điện thoại có được thanh toán khi nhận hàng hay không
   */
  static async codAllowed(phone: string, total: number) {
    const checkout = await SettingsService.get('checkout')
    if (total > checkout.codMaxAmount) return { allowed: false, reason: 'checkout.codTooLarge' }
    if (await BlockedPhone.findBy('phone', phone)) return { allowed: false, reason: 'checkout.codBlocked' }
    const failed = await Order.query().where('phone', phone).where('status', 'failed_delivery').count('* as total')
    if (Number(failed[0].$extras.total) >= checkout.codFailedDeliveryLimit) {
      return { allowed: false, reason: 'checkout.codBlocked' }
    }
    return { allowed: true, reason: null }
  }

  /**
   * Tạo đơn từ giỏ hàng trong một transaction: khoá tồn kho, kiểm tra lại giá,
   * trừ kho, ghi nhận flash sale và mã giảm giá
   */
  static async place(cart: Cart, input: PlaceOrderInput) {
    const provinceName = LocationService.provinceName(input.provinceCode)
    const wardName = LocationService.wardName(input.provinceCode, input.wardCode)
    if (!provinceName || !wardName) throw new BusinessError('checkout.invalidAddress')

    const summary = await CartService.summarize(cart, input.locale, {
      provinceCode: input.provinceCode,
      email: input.email,
      phone: input.phone,
    })
    if (!summary.lines.length) throw new BusinessError('cart.empty')
    if (cart.couponCode && summary.couponError) throw new BusinessError(summary.couponError.key, summary.couponError.data)

    if (input.paymentMethod === 'cod') {
      const cod = await this.codAllowed(input.phone, summary.total)
      if (!cod.allowed) throw new BusinessError(cod.reason!)
    }

    const checkout = await SettingsService.get('checkout')

    return db.transaction(async (trx) => {
      const products = await Product.query({ client: trx }).whereIn('id', summary.lines.map((l) => l.productId))
      const bundleItems = await BundleItem.query({ client: trx }).whereIn(
        'bundle_id',
        products.filter((p) => p.type === 'bundle').map((p) => p.id)
      )

      // Gom số lượng cần trừ theo biến thể thật (combo được tách thành thành phần)
      const needs = new Map<number, number>()
      for (const line of summary.lines) {
        const product = products.find((p) => p.id === line.productId)!
        if (product.type === 'bundle') {
          for (const item of bundleItems.filter((b) => b.bundleId === product.id)) {
            needs.set(item.variantId, (needs.get(item.variantId) ?? 0) + item.quantity * line.quantity)
          }
        } else {
          needs.set(line.variantId, (needs.get(line.variantId) ?? 0) + line.quantity)
        }
      }

      const variants = await ProductVariant.query({ client: trx }).whereIn('id', [...needs.keys()]).forUpdate()
      for (const [variantId, quantity] of needs) {
        const variant = variants.find((v) => v.id === variantId)
        if (!variant || variant.stock < quantity) {
          const line = summary.lines.find((l) => l.variantId === variantId)
          throw new BusinessError('cart.outOfStock', { name: line?.name ?? variant?.sku ?? '' })
        }
      }

      // Giữ suất flash sale bằng câu lệnh có điều kiện để không bán vượt số suất
      for (const line of summary.lines.filter((l) => l.flashSaleItemId)) {
        const result = await trx.rawQuery(
          'UPDATE flash_sale_items SET sold_count = sold_count + ? WHERE id = ? AND sold_count + ? <= quantity_limit RETURNING id',
          [line.flashQuantity, line.flashSaleItemId!, line.flashQuantity]
        )
        if (!result.rows.length) throw new BusinessError('cart.flashSoldOut', { name: line.name })
      }

      const lineVariants = await ProductVariant.query({ client: trx }).whereIn('id', summary.lines.map((l) => l.variantId))

      let couponId: number | null = null
      if (cart.couponCode) {
        const result = await CouponService.apply(
          cart.couponCode,
          { subtotal: summary.subtotal, email: input.email, phone: input.phone },
          trx
        )
        if (!result.ok) throw new BusinessError(result.error, result.data)
        couponId = result.coupon.id
        await Coupon.query({ client: trx }).where('id', couponId).increment('used_count', 1)
      }

      const order = await Order.create(
        {
          code: this.generateCode(),
          userId: input.userId ?? null,
          locale: input.locale,
          status: 'pending',
          paymentMethod: input.paymentMethod,
          paymentStatus: 'unpaid',
          paymentExpiresAt:
            input.paymentMethod === 'vnpay' ? DateTime.now().plus({ minutes: checkout.paymentTimeoutMinutes }) : null,
          customerName: input.customerName,
          email: input.email.toLowerCase(),
          phone: input.phone,
          provinceCode: input.provinceCode,
          provinceName,
          wardCode: input.wardCode,
          wardName,
          addressLine: input.addressLine,
          note: input.note ?? null,
          vatRequested: Boolean(input.vat),
          vatCompanyName: input.vat?.companyName ?? null,
          vatTaxCode: input.vat?.taxCode ?? null,
          vatAddress: input.vat?.address ?? null,
          vatEmail: input.vat?.email ?? null,
          subtotal: summary.subtotal,
          shippingFee: summary.shippingFee,
          discount: summary.discount,
          total: summary.total,
          couponCode: summary.coupon?.code ?? null,
          utmSource: input.utm?.source?.slice(0, 100) ?? null,
          utmMedium: input.utm?.medium?.slice(0, 100) ?? null,
          utmCampaign: input.utm?.campaign?.slice(0, 100) ?? null,
          referrer: input.utm?.referrer?.slice(0, 500) ?? null,
          ipAddress: input.ipAddress ?? null,
          consentedAt: DateTime.now(),
        },
        { client: trx }
      )

      for (const line of summary.lines) {
        await OrderItem.create(
          {
            orderId: order.id,
            productId: line.productId,
            variantId: line.variantId,
            flashSaleItemId: line.flashSaleItemId,
            flashQuantity: line.flashQuantity,
            productName: line.name,
            variantLabel: line.variantLabel,
            sku: lineVariants.find((v) => v.id === line.variantId)!.sku,
            imagePath: line.image,
            unitPrice: Math.round(line.lineTotal / line.quantity),
            quantity: line.quantity,
            lineTotal: line.lineTotal,
          },
          { client: trx }
        )
      }

      for (const [variantId, quantity] of needs) {
        await this.adjustStock(trx, variantId, -quantity, 'order', { orderId: order.id })
      }

      if (couponId) {
        await CouponUsage.create(
          { couponId, orderId: order.id, email: order.email, phone: order.phone, discount: summary.discount },
          { client: trx }
        )
      }

      await OrderStatusHistory.create(
        { orderId: order.id, fromStatus: null, toStatus: 'pending', actorType: 'customer', actorId: input.userId ?? null },
        { client: trx }
      )

      await CartItem.query({ client: trx }).where('cart_id', cart.id).delete()
      await cart.useTransaction(trx).merge({ convertedAt: DateTime.now(), email: order.email }).save()

      return order
    })
  }

  static async adjustStock(
    trx: TransactionClientContract,
    variantId: number,
    change: number,
    reason: 'order' | 'cancel' | 'return' | 'adjust',
    meta: { orderId?: number; userId?: number; note?: string } = {}
  ) {
    const variant = await ProductVariant.query({ client: trx }).where('id', variantId).forUpdate().firstOrFail()
    variant.stock += change
    await variant.useTransaction(trx).save()
    await InventoryLog.create(
      {
        variantId,
        change,
        stockAfter: variant.stock,
        reason,
        orderId: meta.orderId ?? null,
        userId: meta.userId ?? null,
        note: meta.note ?? null,
      },
      { client: trx }
    )
    return variant
  }

  /**
   * Hoàn kho, hoàn suất flash sale và lượt dùng mã giảm giá khi huỷ đơn
   */
  static async restock(trx: TransactionClientContract, order: Order) {
    const items = await OrderItem.query({ client: trx }).where('order_id', order.id)
    for (const item of items) {
      if (!item.variantId) continue
      const variant = await ProductVariant.find(item.variantId, { client: trx })
      const product = variant && (await Product.find(variant.productId, { client: trx }))
      if (product?.type === 'bundle') {
        const components = await BundleItem.query({ client: trx }).where('bundle_id', product.id)
        for (const c of components) {
          await this.adjustStock(trx, c.variantId, c.quantity * item.quantity, 'cancel', { orderId: order.id })
        }
      } else if (variant) {
        await this.adjustStock(trx, variant.id, item.quantity, 'cancel', { orderId: order.id })
      }
      if (item.flashSaleItemId && item.flashQuantity > 0) {
        await trx.rawQuery(
          'UPDATE flash_sale_items SET sold_count = GREATEST(sold_count - ?, 0) WHERE id = ?',
          [item.flashQuantity, item.flashSaleItemId]
        )
      }
    }
    if (order.couponCode) {
      const coupon = await Coupon.findBy('code', order.couponCode, { client: trx })
      if (coupon && coupon.usedCount > 0) {
        coupon.usedCount -= 1
        await coupon.useTransaction(trx).save()
      }
      await CouponUsage.query({ client: trx }).where('order_id', order.id).delete()
    }
  }

  /**
   * Chuyển trạng thái đơn theo các bước hợp lệ và xử lý tác động đi kèm
   */
  static async changeStatus(order: Order, to: OrderStatus, actor: Actor, note?: string | null) {
    const from = order.status as OrderStatus
    if (!ORDER_TRANSITIONS[from]?.includes(to)) {
      throw new BusinessError('order.invalidTransition', { from, to })
    }

    await db.transaction(async (trx) => {
      order.useTransaction(trx)
      order.status = to

      if (to === 'cancelled') {
        order.cancelledAt = DateTime.now()
        order.cancelReason = note ?? null
        await this.restock(trx, order)
      }

      if (to === 'delivered') {
        order.deliveredAt = DateTime.now()
        if (order.paymentMethod === 'cod') {
          order.paymentStatus = 'paid'
          order.paidAt = DateTime.now()
        }
        const items = await OrderItem.query({ client: trx }).where('order_id', order.id)
        for (const item of items) {
          if (item.productId) {
            await Product.query({ client: trx }).where('id', item.productId).increment('sold_count', item.quantity)
          }
        }
        await this.scheduleCareReminders(trx, order, items)
      }

      await order.save()
      await OrderStatusHistory.create(
        { orderId: order.id, fromStatus: from, toStatus: to, note: note ?? null, actorType: actor.type, actorId: actor.id ?? null },
        { client: trx }
      )
    })
    return order
  }

  /**
   * Lịch nhắc sấy khô lần đầu và nhắc thay hạt trước khi hết hạn 7 ngày
   */
  static async scheduleCareReminders(trx: TransactionClientContract, order: Order, items: OrderItem[]) {
    const productIds = [...new Set(items.map((i) => i.productId).filter(Boolean))] as number[]
    const products = await Product.query({ client: trx }).whereIn('id', productIds)
    const base = order.deliveredAt ?? DateTime.now()

    for (const product of products) {
      if (product.dryIntervalDays) {
        await CareReminder.create(
          { orderId: order.id, productId: product.id, type: 'dry', email: order.email, locale: order.locale, dueAt: base.plus({ days: product.dryIntervalDays }) },
          { client: trx }
        )
      }
      if (product.lifetimeDays && product.lifetimeDays > 14) {
        await CareReminder.create(
          { orderId: order.id, productId: product.id, type: 'replace', email: order.email, locale: order.locale, dueAt: base.plus({ days: product.lifetimeDays - 7 }) },
          { client: trx }
        )
      }
    }
  }

  /**
   * Dữ liệu đơn hàng gửi xuống giao diện
   */
  static async present(order: Order) {
    await order.load('items')
    await order.load('histories', (q) => q.orderBy('created_at', 'asc'))
    return {
      code: order.code,
      status: order.status,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      customerName: order.customerName,
      email: order.email,
      phone: order.phone,
      address: `${order.addressLine}, ${order.wardName}, ${order.provinceName}`,
      note: order.note,
      subtotal: order.subtotal,
      shippingFee: order.shippingFee,
      discount: order.discount,
      total: order.total,
      couponCode: order.couponCode,
      shippingCarrier: order.shippingCarrier,
      trackingCode: order.trackingCode,
      vatRequested: order.vatRequested,
      vatCompanyName: order.vatCompanyName,
      vatTaxCode: order.vatTaxCode,
      canCancel: order.canCustomerCancel,
      canPay: order.paymentMethod === 'vnpay' && order.paymentStatus !== 'paid' && order.status === 'pending',
      canReturn: order.status === 'delivered',
      createdAt: order.createdAt.toISO()!,
      items: order.items.map((i) => ({
        name: i.productName,
        variantLabel: i.variantLabel,
        sku: i.sku,
        image: i.imagePath,
        unitPrice: i.unitPrice,
        quantity: i.quantity,
        lineTotal: i.lineTotal,
        productId: i.productId,
      })),
      histories: order.histories.map((h) => ({ status: h.toStatus, note: h.note, createdAt: h.createdAt.toISO()! })),
    }
  }
}