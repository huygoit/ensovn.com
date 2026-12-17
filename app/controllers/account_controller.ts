import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import hash from '@adonisjs/core/services/hash'
import db from '@adonisjs/lucid/services/db'
import Order from '#models/order'
import Address from '#models/address'
import Wishlist from '#models/wishlist'
import Coupon from '#models/coupon'
import NewsletterSubscriber from '#models/newsletter_subscriber'
import Cart from '#models/cart'
import BusinessError from '#exceptions/business_error'
import CatalogService from '#services/catalog_service'
import LocationService from '#services/location_service'
import { presentCoupon } from '#services/presenters'
import { addressValidator } from '#validators/store'
import { changePasswordValidator, deleteAccountValidator, profileValidator } from '#validators/auth'

const presentOrderRow = (o: Order) => ({
  code: o.code,
  status: o.status,
  paymentStatus: o.paymentStatus,
  paymentMethod: o.paymentMethod,
  total: o.total,
  createdAt: o.createdAt.toISO()!,
})

export default class AccountController {
  async overview({ inertia, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const [orders, stats] = await Promise.all([
      Order.query().where('user_id', user.id).orderBy('created_at', 'desc').limit(5),
      db.from('orders').where('user_id', user.id).whereNot('status', 'cancelled').count('* as count').sum('total as total').first(),
    ])
    return inertia.render('account/overview', {
      orders: orders.map(presentOrderRow),
      stats: { orders: Number(stats?.count ?? 0), spent: Number(stats?.total ?? 0) },
      emailVerified: Boolean(user.emailVerifiedAt),
    })
  }

  async orders({ inertia, auth, request }: HttpContext) {
    const user = auth.getUserOrFail()
    const status = request.input('status')
    const query = Order.query().where('user_id', user.id).orderBy('created_at', 'desc')
    if (status) query.where('status', status)
    const page = await query.paginate(Number(request.input('page', 1)) || 1, 10)
    return inertia.render('account/orders', {
      orders: page.all().map(presentOrderRow),
      meta: { currentPage: page.currentPage, lastPage: page.lastPage },
      status: status ?? null,
    })
  }

  async addresses({ inertia, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const addresses = await Address.query().where('user_id', user.id).orderBy('is_default', 'desc').orderBy('created_at')
    return inertia.render('account/addresses', {
      addresses: addresses.map((a) => ({
        id: a.id,
        fullName: a.fullName,
        phone: a.phone,
        provinceCode: a.provinceCode,
        wardCode: a.wardCode,
        addressLine: a.addressLine,
        isDefault: a.isDefault,
        label: `${a.addressLine}, ${LocationService.wardName(a.provinceCode, a.wardCode)}, ${LocationService.provinceName(a.provinceCode)}`,
      })),
      provinces: LocationService.provinces(),
    })
  }

  async saveAddress({ request, auth, params, response, session, i18n }: HttpContext) {
    const user = auth.getUserOrFail()
    const payload = await request.validateUsing(addressValidator)
    if (!LocationService.wardName(payload.provinceCode, payload.wardCode)) throw new BusinessError('checkout.invalidAddress')

    const address = params.id ? await Address.query().where('user_id', user.id).where('id', params.id).firstOrFail() : new Address()
    const isFirst = !(await Address.query().where('user_id', user.id).first())
    address.merge({ ...payload, phone: payload.phone.replace(/^\+84/, '0'), userId: user.id, isDefault: Boolean(payload.isDefault) || isFirst })
    await db.transaction(async (trx) => {
      if (address.isDefault) await Address.query({ client: trx }).where('user_id', user.id).update({ isDefault: false })
      await address.useTransaction(trx).save()
    })
    session.flash('success', i18n.t('messages.common.saved'))
    return response.redirect().back()
  }

  async deleteAddress({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const address = await Address.query().where('user_id', user.id).where('id', params.id).firstOrFail()
    await address.delete()
    if (address.isDefault) {
      const next = await Address.query().where('user_id', user.id).first()
      if (next) await next.merge({ isDefault: true }).save()
    }
    return response.redirect().back()
  }

  async wishlist({ inertia, auth, i18n }: HttpContext) {
    const user = auth.getUserOrFail()
    const items = await Wishlist.query().where('user_id', user.id).orderBy('created_at', 'desc')
    const products = items.length ? await CatalogService.cardQuery().whereIn('id', items.map((i) => i.productId)) : []
    return inertia.render('account/wishlist', { products: await CatalogService.cards(products, i18n.locale) })
  }

  async coupons({ inertia, i18n }: HttpContext) {
    const now = DateTime.now().toSQL()!
    const coupons = await Coupon.query()
      .where('is_active', true)
      .where('is_public', true)
      .where((q) => q.whereNull('ends_at').orWhere('ends_at', '>', now))
      .orderBy('min_order_amount')
    return inertia.render('account/coupons', {
      coupons: coupons.filter((c) => c.usageLimit === null || c.usedCount < c.usageLimit).map((c) => presentCoupon(c, i18n.locale)),
    })
  }

  async profile({ inertia, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    return inertia.render('account/profile', {
      profile: { fullName: user.fullName, email: user.email, phone: user.phone, marketingOptIn: user.marketingOptIn, hasPassword: Boolean(user.password), emailVerified: Boolean(user.emailVerifiedAt) },
    })
  }

  async updateProfile({ request, auth, response, session, i18n }: HttpContext) {
    const user = auth.getUserOrFail()
    const payload = await request.validateUsing(profileValidator)
    user.merge({ fullName: payload.fullName, phone: payload.phone?.replace(/^\+84/, '0') ?? null, marketingOptIn: Boolean(payload.marketingOptIn) })
    await user.save()
    if (payload.marketingOptIn) {
      await NewsletterSubscriber.updateOrCreate({ email: user.email }, { email: user.email, locale: i18n.locale, unsubscribedAt: null })
    } else {
      await NewsletterSubscriber.query().where('email', user.email).update({ unsubscribedAt: DateTime.now().toSQL() })
    }
    session.flash('success', i18n.t('messages.common.saved'))
    return response.redirect().back()
  }

  async changePassword({ request, auth, response, session, i18n }: HttpContext) {
    const user = auth.getUserOrFail()
    const payload = await request.validateUsing(changePasswordValidator)
    // Tài khoản tạo bằng Google chưa có mật khẩu thì được đặt mới không cần mật khẩu cũ
    if (user.password && !(await hash.verify(user.password, payload.currentPassword ?? ''))) {
      throw new BusinessError('account.wrongPassword')
    }
    user.password = payload.password
    await user.save()
    session.flash('success', i18n.t('messages.common.saved'))
    return response.redirect().back()
  }

  /**
   * Xoá tài khoản theo yêu cầu (Nghị định 13/2023): xoá dữ liệu cá nhân,
   * đơn hàng giữ lại để đối soát nhưng che thông tin liên hệ
   */
  async destroy({ request, auth, response, session, i18n }: HttpContext) {
    const user = auth.getUserOrFail()
    const { password } = await request.validateUsing(deleteAccountValidator)
    if (user.isStaff) throw new BusinessError('account.wrongPassword')
    if (user.password && !(await hash.verify(user.password, password ?? ''))) throw new BusinessError('account.wrongPassword')

    const active = await Order.query().where('user_id', user.id).whereIn('status', ['pending', 'confirmed', 'shipping']).first()
    if (active) throw new BusinessError('account.activeOrders')

    await db.transaction(async (trx) => {
      await Order.query({ client: trx })
        .where('user_id', user.id)
        .update({ userId: null, customerName: 'Đã xoá', email: `deleted-${user.id}@ensodana.invalid`, phone: '0000000000', addressLine: '-', ipAddress: null })
      await NewsletterSubscriber.query({ client: trx }).where('email', user.email).delete()
      await Cart.query({ client: trx }).where('user_id', user.id).delete()
      await user.useTransaction(trx).delete()
    })
    await auth.use('web').logout()
    session.flash('success', i18n.t('messages.account.deleted'))
    return response.redirect(`/${i18n.locale}`)
  }
}
