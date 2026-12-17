import type { HttpContext } from '@adonisjs/core/http'
import Product from '#models/product'
import Review from '#models/review'
import OrderItem from '#models/order_item'
import ProductQuestion from '#models/product_question'
import StockNotification from '#models/stock_notification'
import Wishlist from '#models/wishlist'
import NewsletterSubscriber from '#models/newsletter_subscriber'
import Lead from '#models/lead'
import ProductVariant from '#models/product_variant'
import BusinessError from '#exceptions/business_error'
import ImageService from '#services/image_service'
import TurnstileService from '#services/turnstile_service'
import NotificationService from '#services/notification_service'
import { emailOnlyValidator, leadValidator, questionValidator, reviewValidator } from '#validators/store'

/**
 * Các tương tác của khách: đánh giá, hỏi đáp, yêu thích, báo có hàng, đăng ký nhận tin, liên hệ đại lý
 */
export default class EngagementController {
  async storeReview({ request, params, auth, session, response, i18n }: HttpContext) {
    const user = auth.getUserOrFail()
    const product = await Product.findOrFail(params.id)
    const payload = await request.validateUsing(reviewValidator)

    // Mỗi đơn đã giao được đánh giá sản phẩm một lần
    const reviewedOrderIds = (await Review.query().where('user_id', user.id).where('product_id', product.id).select('order_id')).map((r) => r.orderId)
    const orderItem = await OrderItem.query()
      .where('product_id', product.id)
      .whereHas('order', (q) => q.where('user_id', user.id).where('status', 'delivered'))
      .if(reviewedOrderIds.length > 0, (q) => q.whereNotIn('order_id', reviewedOrderIds as number[]))
      .first()
    if (!orderItem) throw new BusinessError('product.reviewNeedPurchase')

    const images: string[] = []
    for (const file of payload.images ?? []) images.push(await ImageService.store(file, 'reviews'))

    await Review.create({
      productId: product.id,
      userId: user.id,
      orderId: orderItem.orderId,
      authorName: user.fullName || user.email.split('@')[0],
      rating: payload.rating,
      content: payload.content,
      images,
      isVerifiedPurchase: true,
      status: 'pending',
    })
    session.flash('success', i18n.t('messages.product.reviewSubmitted'))
    return response.redirect().back()
  }

  async storeQuestion({ request, params, auth, session, response, i18n }: HttpContext) {
    const product = await Product.findOrFail(params.id)
    const payload = await request.validateUsing(questionValidator)
    if (!(await TurnstileService.verify(payload.turnstileToken, request.ip()))) {
      throw new BusinessError('common.captchaFailed')
    }
    await ProductQuestion.create({
      productId: product.id,
      userId: auth.user?.id ?? null,
      authorName: payload.authorName,
      email: payload.email ?? null,
      question: payload.question,
      status: 'pending',
    })
    session.flash('success', i18n.t('messages.product.questionSubmitted'))
    return response.redirect().back()
  }

  async notifyStock({ request, session, response, i18n }: HttpContext) {
    const { email, variantId } = await request.validateUsing(emailOnlyValidator)
    const variant = await ProductVariant.findOrFail(variantId)
    await StockNotification.firstOrCreate({ variantId: variant.id, email, notifiedAt: null }, { variantId: variant.id, email, locale: i18n.locale })
    session.flash('success', i18n.t('messages.product.notifyDone'))
    return response.redirect().back()
  }

  async toggleWishlist({ params, auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const product = await Product.findOrFail(params.id)
    const existing = await Wishlist.query().where('user_id', user.id).where('product_id', product.id).first()
    if (existing) await existing.delete()
    else await Wishlist.create({ userId: user.id, productId: product.id })
    return response.redirect().back()
  }

  async subscribe({ request, session, response, i18n }: HttpContext) {
    const { email } = await request.validateUsing(emailOnlyValidator)
    const existing = await NewsletterSubscriber.findBy('email', email)
    if (existing) {
      existing.unsubscribedAt = null
      await existing.save()
    } else {
      await NewsletterSubscriber.create({ email, locale: i18n.locale })
    }
    session.flash('success', i18n.t('messages.home.newsletterDone'))
    return response.redirect().back()
  }

  async storeLead({ request, session, response, i18n }: HttpContext) {
    const { turnstileToken, ...payload } = await request.validateUsing(leadValidator)
    if (!(await TurnstileService.verify(turnstileToken, request.ip()))) {
      throw new BusinessError('common.captchaFailed')
    }
    const lead = await Lead.create({ ...payload, status: 'new' })
    await NotificationService.newLead(lead)
    session.flash('success', i18n.t('messages.pages.leadSubmitted'))
    return response.redirect().back()
  }
}
