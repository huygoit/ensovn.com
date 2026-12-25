import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import Banner from '#models/banner'
import Faq from '#models/faq'
import Review from '#models/review'
import Post from '#models/post'
import Coupon from '#models/coupon'
import CatalogService from '#services/catalog_service'
import { presentBanner, presentCoupon, presentFaq, presentPost, presentReview } from '#services/presenters'
import { tr } from '#services/i18n_helpers'

export default class HomeController {
  async index({ inertia, i18n }: HttpContext) {
    const locale = i18n.locale
    const now = DateTime.now().toSQL()!

    const [banners, flashSale, singles, bundles, reviews, faqs, posts, coupons] = await Promise.all([
      Banner.query()
        .where('is_active', true)
        .where('position', 'hero')
        .where((q) => q.whereNull('starts_at').orWhere('starts_at', '<=', now))
        .where((q) => q.whereNull('ends_at').orWhere('ends_at', '>', now))
        .orderBy('sort_order'),
      CatalogService.activeFlashSale(locale),
      CatalogService.cardQuery().where('type', 'single'),
      CatalogService.cardQuery().where('type', 'bundle').orderBy('sort_order').limit(4),
      Review.query().where('status', 'approved').where('rating', '>=', 4).preload('product').orderBy('created_at', 'desc').limit(6),
      Faq.query().where('is_active', true).where('show_on_home', true).orderBy('sort_order').limit(6),
      Post.query().where('is_active', true).whereNotNull('published_at').where('published_at', '<=', now).orderBy('published_at', 'desc').limit(3),
      Coupon.query()
        .where('is_active', true)
        .where('is_public', true)
        .where((q) => q.whereNull('ends_at').orWhere('ends_at', '>', now))
        .where((q) => q.whereNull('starts_at').orWhere('starts_at', '<=', now))
        .orderBy('min_order_amount')
        .limit(4),
    ])

    const cards = await CatalogService.cards(singles, locale)
    const byField = (field: 'sortOrder' | 'soldCount' | 'createdAt') =>
      [...singles]
        .sort((a, b) => (field === 'sortOrder' ? a.sortOrder - b.sortOrder : field === 'soldCount' ? b.soldCount - a.soldCount : b.createdAt.toMillis() - a.createdAt.toMillis()))
        .slice(0, 8)
        .map((p) => cards.find((c) => c.id === p.id)!)

    return inertia.render('home', {
      banners: await Promise.all(
        banners.map(async (b) => ({ ...presentBanner(b, locale), linkUrl: await CatalogService.localizePath(b.linkUrl, locale) }))
      ),
      flashSale,
      featured: byField('sortOrder').filter((c) => singles.find((p) => p.id === c.id)?.isFeatured),
      bestSelling: byField('soldCount'),
      newest: byField('createdAt'),
      bundles: await CatalogService.cards(bundles, locale),
      reviews: reviews.map((r) => ({ ...presentReview(r), productName: tr(r.product.name, locale), productSlug: tr(r.product.slug, locale) })),
      faqs: faqs.map((f) => presentFaq(f, locale)),
      posts: posts.map((p) => presentPost(p, locale)),
      coupons: coupons.filter((c) => c.usageLimit === null || c.usedCount < c.usageLimit).map((c) => presentCoupon(c, locale)),
    })
  }
}
