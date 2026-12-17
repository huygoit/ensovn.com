import { DateTime } from 'luxon'
import Coupon from '#models/coupon'
import CouponUsage from '#models/coupon_usage'
import type { TransactionClientContract } from '@adonisjs/lucid/types/database'

export type CouponResult =
  | { ok: true; coupon: Coupon; discount: number; freeShipping: boolean }
  | { ok: false; error: string; data?: Record<string, number> }

type Context = { subtotal: number; email?: string | null; phone?: string | null }

export default class CouponService {
  static async apply(
    code: string,
    ctx: Context,
    trx?: TransactionClientContract
  ): Promise<CouponResult> {
    const query = Coupon.query({ client: trx }).whereRaw('upper(code) = ?', [code.trim().toUpperCase()])
    if (trx) query.forUpdate()
    const coupon = await query.first()

    if (!coupon || !coupon.isActive) return { ok: false, error: 'coupon.invalid' }

    const now = DateTime.now()
    if (coupon.startsAt && coupon.startsAt > now) return { ok: false, error: 'coupon.notStarted' }
    if (coupon.endsAt && coupon.endsAt < now) return { ok: false, error: 'coupon.expired' }
    if (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit) {
      return { ok: false, error: 'coupon.exhausted' }
    }
    if (ctx.subtotal < coupon.minOrderAmount) {
      return { ok: false, error: 'coupon.minOrder', data: { amount: coupon.minOrderAmount } }
    }

    if (coupon.usagePerCustomer !== null && (ctx.email || ctx.phone)) {
      const used = await CouponUsage.query({ client: trx })
        .where('coupon_id', coupon.id)
        .where((q) => {
          if (ctx.email) q.orWhere('email', ctx.email.toLowerCase())
          if (ctx.phone) q.orWhere('phone', ctx.phone)
        })
        .count('* as total')
      if (Number(used[0].$extras.total) >= coupon.usagePerCustomer) {
        return { ok: false, error: 'coupon.usedUp' }
      }
    }

    return { ok: true, coupon, ...this.discountFor(coupon, ctx.subtotal) }
  }

  static discountFor(coupon: Coupon, subtotal: number) {
    if (coupon.type === 'free_shipping') return { discount: 0, freeShipping: true }
    if (coupon.type === 'percent') {
      const raw = Math.floor((subtotal * coupon.value) / 100)
      const capped = coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw
      return { discount: Math.min(capped, subtotal), freeShipping: false }
    }
    return { discount: Math.min(coupon.value, subtotal), freeShipping: false }
  }
}
