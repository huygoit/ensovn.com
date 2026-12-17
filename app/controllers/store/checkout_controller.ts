import type { HttpContext } from '@adonisjs/core/http'
import Address from '#models/address'
import NewsletterSubscriber from '#models/newsletter_subscriber'
import CartService from '#services/cart_service'
import OrderService from '#services/order_service'
import LocationService from '#services/location_service'
import VnpayService from '#services/vnpay_service'
import MailService from '#services/mail_service'
import NotificationService from '#services/notification_service'
import PaymentService from '#services/payment_service'
import OrderAccess from '#services/order_access'
import type { UtmData } from '#middleware/utm_middleware'
import { checkoutValidator } from '#validators/store'

export default class CheckoutController {
  async show(ctx: HttpContext) {
    const { inertia, i18n, request, auth, response } = ctx
    const cart = await CartService.current(ctx)
    const provinceCode = Number(request.input('province')) || null
    const summary = await CartService.summarize(cart, i18n.locale, { provinceCode, email: auth.user?.email })
    if (!summary.lines.length) return response.redirect(`/${i18n.locale}/cart`)

    const user = auth.user
    const addresses = user ? await Address.query().where('user_id', user.id).orderBy('is_default', 'desc') : []

    return inertia.render('checkout', {
      summary,
      provinces: LocationService.provinces(),
      vnpayEnabled: VnpayService.configured,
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
      defaults: { customerName: user?.fullName ?? '', email: user?.email ?? '', phone: user?.phone ?? '' },
    })
  }

  async wards({ params }: HttpContext) {
    return LocationService.wards(Number(params.province))
  }

  async store(ctx: HttpContext) {
    const { request, i18n, auth, response, inertia } = ctx
    const payload = await request.validateUsing(checkoutValidator)
    const cart = await CartService.current(ctx)
    if (!cart) return response.redirect(`/${i18n.locale}/cart`)

    const utm = request.cookie('utm') as UtmData | null
    const order = await OrderService.place(cart, {
      customerName: payload.customerName,
      email: payload.email,
      phone: payload.phone.replace(/^\+84/, '0'),
      provinceCode: payload.provinceCode,
      wardCode: payload.wardCode,
      addressLine: payload.addressLine,
      note: payload.note,
      paymentMethod: payload.paymentMethod === 'vnpay' && VnpayService.configured ? 'vnpay' : 'cod',
      vat: payload.vatRequested
        ? { companyName: payload.vatCompanyName!, taxCode: payload.vatTaxCode!, address: payload.vatAddress!, email: payload.vatEmail || payload.email }
        : null,
      utm,
      ipAddress: request.ip(),
      userId: auth.user?.id ?? null,
      locale: i18n.locale,
    })

    const user = auth.user
    if (user && payload.saveAddress) {
      const hasAddress = await Address.query().where('user_id', user.id).first()
      await Address.create({
        userId: user.id,
        fullName: payload.customerName,
        phone: order.phone,
        provinceCode: payload.provinceCode,
        wardCode: payload.wardCode,
        addressLine: payload.addressLine,
        isDefault: !hasAddress,
      })
    }
    if (user && !user.phone) {
      user.phone = order.phone
      await user.save()
    }
    if (payload.marketingOptIn) {
      await NewsletterSubscriber.updateOrCreate({ email: order.email }, { email: order.email, locale: i18n.locale, unsubscribedAt: null })
    }

    OrderAccess.grant(ctx, order.code)
    await MailService.orderPlaced(order)
    await NotificationService.newOrder(order)

    if (order.paymentMethod === 'vnpay') {
      return inertia.location(await PaymentService.vnpayUrl(ctx, order))
    }
    return response.redirect(`/${i18n.locale}/orders/${order.code}/thank-you`)
  }
}
