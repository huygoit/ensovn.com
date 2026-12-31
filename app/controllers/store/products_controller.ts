import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import Category from '#models/category'
import Product from '#models/product'
import Review from '#models/review'
import ProductQuestion from '#models/product_question'
import SlugRedirect from '#models/slug_redirect'
import Wishlist from '#models/wishlist'
import OrderItem from '#models/order_item'
import CatalogService, { imageUrl } from '#services/catalog_service'
import SettingsService from '#services/settings_service'
import { plainMarkdown, renderMarkdown } from '#services/markdown'
import { presentReview } from '#services/presenters'
import { tr } from '#services/i18n_helpers'
import { notFound } from '#exceptions/not_found'

const PER_PAGE = 12
const MIN_PRICE_SQL = '(select min(price) from product_variants pv where pv.product_id = products.id and pv.is_active)'
const PRICE_RANGES: Record<string, [number, number | null]> = {
  'under-150': [0, 150000],
  '150-300': [150000, 300000],
  'over-300': [300000, null],
}

export default class ProductsController {
  async index(ctx: HttpContext) {
    const categorySlug = ctx.request.input('category')
    // URL cũ ?category= chuyển 301 sang /products/:slug
    if (typeof categorySlug === 'string' && categorySlug.trim()) {
      return this.redirectCategoryQuery(ctx, categorySlug.trim())
    }
    return this.catalog(ctx, null)
  }

  /**
   * Danh sách sản phẩm, có thể lọc theo danh mục trên đường dẫn /products/:slug
   */
  private async catalog({ inertia, request, i18n }: HttpContext, category: Category | null) {
    const locale = i18n.locale
    const { q, sort = 'featured', price, flash, page = 1 } = request.qs()
    const keyword = typeof q === 'string' ? q.trim().slice(0, 100) : ''

    const query = CatalogService.cardQuery()
    if (category) query.where('category_id', category.id)
    if (keyword) {
      query.where((qb) =>
        qb
          .whereRaw(`unaccent(lower(name->>'vi')) like unaccent(lower(?))`, [`%${keyword}%`])
          .orWhereRaw(`unaccent(lower(name->>'en')) like unaccent(lower(?))`, [`%${keyword}%`])
          .orWhereRaw(`unaccent(lower(short_description->>?)) like unaccent(lower(?))`, [locale, `%${keyword}%`])
      )
    }
    if (typeof price === 'string' && PRICE_RANGES[price]) {
      const [min, max] = PRICE_RANGES[price]
      query.whereRaw(`${MIN_PRICE_SQL} >= ?`, [min])
      if (max) query.whereRaw(`${MIN_PRICE_SQL} < ?`, [max])
    }
    if (flash) {
      const flashMap = await CatalogService.flashPrices()
      const variantIds = [...flashMap.keys()]
      query.whereHas('variants', (v) => v.whereIn('id', variantIds.length ? variantIds : [0]))
    }

    switch (sort) {
      case 'newest':
        query.orderBy('created_at', 'desc')
        break
      case 'best_selling':
        query.orderBy('sold_count', 'desc')
        break
      case 'price_asc':
        query.orderByRaw(`${MIN_PRICE_SQL} asc`)
        break
      case 'price_desc':
        query.orderByRaw(`${MIN_PRICE_SQL} desc`)
        break
      default:
        query.orderBy('is_featured', 'desc').orderBy('sort_order')
    }

    const paginator = await query.paginate(Number(page) || 1, PER_PAGE)
    const products = await CatalogService.cards(paginator.all(), locale)

    const alternates = category
      ? { vi: `/vi/products/${category.slug.vi}`, en: `/en/products/${category.slug.en}` }
      : { vi: '/vi/products', en: '/en/products' }

    return inertia.render('products/index', {
      products,
      meta: { total: paginator.total, currentPage: paginator.currentPage, lastPage: paginator.lastPage },
      filters: { category: category ? tr(category.slug, locale) : null, q: keyword, sort, price: price ?? null, flash: Boolean(flash) },
      category: category
        ? { name: tr(category.name, locale), description: tr(category.description, locale), icon: category.icon, slugs: category.slug }
        : null,
      alternates,
    })
  }

  private async redirectCategoryQuery(ctx: HttpContext, categorySlug: string) {
    const locale = ctx.i18n.locale
    const category = await this.findCategory(categorySlug)
    const target = category ? `/${locale}/products/${tr(category.slug, locale)}` : `/${locale}/products`
    const params = new URLSearchParams()
    for (const [key, value] of Object.entries(ctx.request.qs())) {
      if (key === 'category' || value === undefined || value === null || value === '') continue
      params.set(key, String(value))
    }
    const qs = params.toString()
    return ctx.response.redirect().withQs(false).status(301).toPath(qs ? `${target}?${qs}` : target)
  }

  private findCategory(slug: string) {
    // Chấp nhận slug của cả hai ngôn ngữ để link chia sẻ vẫn chạy khi đổi ngôn ngữ
    return Category.query()
      .where('is_active', true)
      .where((qb) => qb.whereRaw(`slug->>'vi' = ?`, [slug]).orWhereRaw(`slug->>'en' = ?`, [slug]))
      .first()
  }

  private querySuffix(request: HttpContext['request']) {
    const raw = request.url(true)
    const index = raw.indexOf('?')
    return index >= 0 ? raw.slice(index) : ''
  }

  /**
   * Gợi ý tìm kiếm trả JSON cho ô tìm kiếm
   */
  async suggest({ request, i18n }: HttpContext) {
    const keyword = String(request.input('q', '')).trim().slice(0, 100)
    if (keyword.length < 2) return []
    const products = await CatalogService.cardQuery()
      .where((qb) =>
        qb
          .whereRaw(`unaccent(lower(name->>'vi')) like unaccent(lower(?))`, [`%${keyword}%`])
          .orWhereRaw(`unaccent(lower(name->>'en')) like unaccent(lower(?))`, [`%${keyword}%`])
      )
      .orderBy('sold_count', 'desc')
      .limit(6)
    const cards = await CatalogService.cards(products, i18n.locale)
    return cards.map((c) => ({ id: c.id, name: c.name, slug: c.slug, image: c.image, icon: c.icon, price: c.price }))
  }

  async show(ctx: HttpContext) {
    const { inertia, params, i18n, response, auth } = ctx
    const locale = i18n.locale

    const category = await this.findCategory(params.slug)
    if (category) {
      const correct = tr(category.slug, locale)
      const leftoverCategory = ctx.request.input('category')
      if (correct !== params.slug || leftoverCategory) {
        const search = new URLSearchParams()
        for (const [key, value] of Object.entries(ctx.request.qs())) {
          if (key === 'category' || value === undefined || value === null || value === '') continue
          search.set(key, String(value))
        }
        const qs = search.toString()
        return response.redirect().withQs(false).status(301).toPath(`/${locale}/products/${correct}${qs ? `?${qs}` : ''}`)
      }
      return this.catalog(ctx, category)
    }

    const categoryRedirect = await SlugRedirect.query().where('entity_type', 'category').where('old_slug', params.slug).orderBy('created_at', 'desc').first()
    if (categoryRedirect) {
      const target = await Category.query().where('id', categoryRedirect.entityId).where('is_active', true).first()
      if (target) return response.redirect().withQs(false).status(301).toPath(`/${locale}/products/${tr(target.slug, locale)}${this.querySuffix(ctx.request)}`)
    }

    const product = await CatalogService.findBySlug(params.slug, locale)

    if (!product) {
      return this.redirectOldSlug(params.slug, locale, response)
    }

    const [flash, reviews, ratingRows, questions, related, settings] = await Promise.all([
      CatalogService.flashPrices(product.variants.map((v) => v.id)),
      Review.query().where('product_id', product.id).where('status', 'approved').orderBy('created_at', 'desc').limit(20),
      db.from('reviews').where('product_id', product.id).where('status', 'approved').select('rating').count('* as total').groupBy('rating'),
      ProductQuestion.query().where('product_id', product.id).where('status', 'answered').orderBy('answered_at', 'desc').limit(20),
      CatalogService.cardQuery().where('category_id', product.categoryId ?? 0).whereNot('id', product.id).orderBy('sort_order').limit(4),
      SettingsService.all(),
    ])

    const variants = product.variants.map((v) => {
      const flashPrice = flash.get(v.id)
      return {
        id: v.id,
        label: tr(v.label, locale),
        sku: v.sku,
        price: flashPrice?.salePrice ?? v.price,
        regularPrice: v.price,
        compareAtPrice: flashPrice ? v.price : v.compareAtPrice && v.compareAtPrice > v.price ? v.compareAtPrice : null,
        stock: CatalogService.availableStock(product, v),
        isDefault: v.isDefault,
        flash: flashPrice ?? null,
      }
    })

    const bundleParts = product.type === 'bundle' ? await this.bundleParts(product, locale) : []
    const boughtTogether = await this.boughtTogether(product, locale)
    const wishlisted = auth.user ? Boolean(await Wishlist.query().where('user_id', auth.user.id).where('product_id', product.id).first()) : false
    const canReview = auth.user ? await this.canReview(auth.user.id, product.id) : false

    const distribution = [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: Number(ratingRows.find((r) => r.rating === star)?.total ?? 0),
    }))

    return inertia.render('products/show', {
      product: {
        id: product.id,
        type: product.type,
        name: tr(product.name, locale),
        slug: tr(product.slug, locale),
        shortDescription: plainMarkdown(tr(product.shortDescription, locale)),
        shortDescriptionHtml: renderMarkdown(tr(product.shortDescription, locale)),
        descriptionHtml: renderMarkdown(tr(product.description, locale)),
        usageHtml: renderMarkdown(tr(product.usageGuide, locale)),
        metaTitle: tr(product.metaTitle, locale),
        metaDescription: tr(product.metaDescription, locale),
        specs: (product.specs ?? []).map((s) => ({ label: tr(s.label, locale), value: tr(s.value, locale) })),
        category: product.category ? { name: tr(product.category.name, locale), slug: tr(product.category.slug, locale), icon: product.category.icon } : null,
        icon: product.category?.icon ?? 'package',
        images: product.images.map((img) => ({ thumb: imageUrl(img.path, 400)!, medium: imageUrl(img.path, 800)!, large: imageUrl(img.path, 1200)! })),
        ratingAvg: Number(product.ratingAvg),
        ratingCount: product.ratingCount,
        soldCount: product.soldCount,
        dryIntervalDays: product.dryIntervalDays,
        variants,
        bundleParts,
      },
      alternates: {
        vi: `/vi/products/${tr(product.slug, 'vi')}`,
        en: `/en/products/${tr(product.slug, 'en')}`,
      },
      reviews: reviews.map(presentReview),
      distribution,
      questions: questions.map((q) => ({ id: q.id, authorName: q.authorName, question: q.question, answer: q.answer, answeredAt: q.answeredAt?.toISO() ?? null })),
      related: await CatalogService.cards(related, locale),
      boughtTogether,
      wishlisted,
      canReview,
      shipping: { estimatedDays: settings.shipping.estimatedDays, returnWindowDays: settings.checkout.returnWindowDays },
    })
  }

  /**
   * Slug cũ hoặc slug của ngôn ngữ khác thì chuyển hướng 301 về slug đúng
   */
  private async redirectOldSlug(slug: string, locale: string, response: HttpContext['response']) {
    const other = locale === 'vi' ? 'en' : 'vi'
    const byOtherLocale = await Product.query().where('is_active', true).whereRaw('slug->>? = ?', [other, slug]).first()
    if (byOtherLocale) return response.redirect().status(301).toPath(`/${locale}/products/${tr(byOtherLocale.slug, locale)}`)

    const redirect = await SlugRedirect.query().where('entity_type', 'product').where('old_slug', slug).orderBy('created_at', 'desc').first()
    if (redirect) {
      const target = await Product.query().where('id', redirect.entityId).where('is_active', true).first()
      if (target) return response.redirect().status(301).toPath(`/${locale}/products/${tr(target.slug, locale)}`)
    }
    return notFound()
  }

  private async bundleParts(product: Product, locale: string) {
    const ids = product.bundleItems.map((i) => i.variant.productId)
    const parts = await CatalogService.cardQuery().whereIn('id', ids)
    const cards = await CatalogService.cards(parts, locale)
    return product.bundleItems.map((item) => ({
      quantity: item.quantity,
      variantLabel: tr(item.variant.label, locale),
      product: cards.find((c) => c.id === item.variant.productId)!,
    })).filter((p) => p.product)
  }

  /**
   * Sản phẩm hay được mua cùng dựa trên đơn hàng thực tế, chưa đủ dữ liệu thì gợi ý combo
   */
  private async boughtTogether(product: Product, locale: string) {
    const rows = await db
      .from('order_items as a')
      .join('order_items as b', 'a.order_id', 'b.order_id')
      .where('a.product_id', product.id)
      .whereNot('b.product_id', product.id)
      .whereNotNull('b.product_id')
      .groupBy('b.product_id')
      .select('b.product_id')
      .count('* as total')
      .orderBy('total', 'desc')
      .limit(3)

    let ids = rows.map((r) => r.product_id as number)
    if (ids.length < 2) {
      const bundles = await CatalogService.cardQuery()
        .where('type', 'bundle')
        .whereNot('id', product.id)
        .whereHas('bundleItems', (q) => q.whereHas('variant', (v) => v.where('product_id', product.id)))
        .limit(3)
      ids = [...new Set([...ids, ...bundles.map((b) => b.id)])]
    }
    if (!ids.length) return []
    return CatalogService.cards(await CatalogService.cardQuery().whereIn('id', ids), locale)
  }

  /**
   * Chỉ khách đã nhận hàng mới được đánh giá, mỗi đơn một lần
   */
  private async canReview(userId: number, productId: number) {
    const delivered = await OrderItem.query()
      .where('product_id', productId)
      .whereHas('order', (q) => q.where('user_id', userId).where('status', 'delivered'))
      .first()
    if (!delivered) return false
    const existing = await Review.query().where('user_id', userId).where('product_id', productId).where('order_id', delivered.orderId).first()
    return !existing
  }
}
