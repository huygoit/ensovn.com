import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import Page from '#models/page'
import Post from '#models/post'
import Faq from '#models/faq'
import Certificate from '#models/certificate'
import Retailer from '#models/retailer'
import SlugRedirect from '#models/slug_redirect'
import CatalogService, { imageUrl } from '#services/catalog_service'
import LocationService from '#services/location_service'
import { renderMarkdown } from '#services/markdown'
import { presentFaq, presentPost } from '#services/presenters'
import { tr } from '#services/i18n_helpers'
import { notFound } from '#exceptions/not_found'

const BUSINESS_SLUG = { vi: 'giai-phap-doanh-nghiep', en: 'business-solutions' }

export default class ContentController {
  async page({ params, i18n, inertia, response }: HttpContext) {
    const locale = i18n.locale
    // Trang doanh nghiệp chỉ còn một URL chuẩn /business, tránh trùng nội dung
    if (params.slug === BUSINESS_SLUG.vi || params.slug === BUSINESS_SLUG.en) {
      return response.redirect().status(301).toPath(`/${locale}/business`)
    }
    const page = await this.findBySlug(Page, params.slug, locale)
    if (!page) return this.redirectOrNotFound('page', params.slug, locale, 'pages', response)
    return inertia.render('content/page', {
      page: {
        title: tr(page.title, locale),
        html: renderMarkdown(tr(page.content, locale)),
        metaDescription: tr(page.metaDescription, locale) || plainExcerpt(tr(page.content, locale)),
        updatedAt: (page.updatedAt ?? page.createdAt).toISO()!,
      },
      alternates: { vi: `/vi/pages/${page.slug.vi}`, en: `/en/pages/${page.slug.en}` },
    })
  }

  async blog({ i18n, inertia, request }: HttpContext) {
    const posts = await Post.query()
      .where('is_active', true)
      .whereNotNull('published_at')
      .where('published_at', '<=', DateTime.now().toSQL()!)
      .orderBy('published_at', 'desc')
      .paginate(Number(request.input('page', 1)) || 1, 9)
    return inertia.render('content/blog', {
      posts: posts.all().map((p) => presentPost(p, i18n.locale)),
      meta: { currentPage: posts.currentPage, lastPage: posts.lastPage },
    })
  }

  async post({ params, i18n, inertia, response }: HttpContext) {
    const locale = i18n.locale
    const post = await this.findBySlug(Post, params.slug, locale)
    if (!post || !post.publishedAt || post.publishedAt > DateTime.now()) {
      return this.redirectOrNotFound('post', params.slug, locale, 'blog', response)
    }
    const others = await Post.query().where('is_active', true).whereNot('id', post.id).whereNotNull('published_at').where('published_at', '<=', DateTime.now().toSQL()!).orderBy('published_at', 'desc').limit(3)
    const products = await CatalogService.cardQuery().where('is_featured', true).orderBy('sold_count', 'desc').limit(4)
    return inertia.render('content/post', {
      post: { ...presentPost(post, locale), html: renderMarkdown(tr(post.content, locale)), coverLarge: imageUrl(post.coverPath, 1200) },
      others: others.map((p) => presentPost(p, locale)),
      products: await CatalogService.cards(products, locale),
      alternates: { vi: `/vi/blog/${post.slug.vi}`, en: `/en/blog/${post.slug.en}` },
    })
  }

  async faq({ i18n, inertia }: HttpContext) {
    const faqs = await Faq.query().where('is_active', true).orderBy('group').orderBy('sort_order')
    return inertia.render('content/faq', { faqs: faqs.map((f) => presentFaq(f, i18n.locale)) })
  }

  async guides({ i18n, inertia }: HttpContext) {
    const products = await CatalogService.cardQuery().where('type', 'single').orderBy('sort_order')
    return inertia.render('content/guides', { products: await CatalogService.cards(products, i18n.locale) })
  }

  /**
   * Trang hướng dẫn chi tiết của từng sản phẩm, đích đến của mã QR in trên bao bì
   */
  async guide({ params, i18n, inertia, response }: HttpContext) {
    const locale = i18n.locale
    const product = await CatalogService.findBySlug(params.slug, locale)
    // Combo không có hướng dẫn riêng, chuyển về trang sản phẩm
    if (product?.type === 'bundle') {
      return response.redirect().status(301).toPath(`/${locale}/products/${tr(product.slug, locale)}`)
    }
    if (!product) {
      const other = locale === 'vi' ? 'en' : 'vi'
      const found = await CatalogService.cardQuery().whereRaw('slug->>? = ?', [other, params.slug]).first()
      if (found) {
        const target = found.type === 'bundle' ? `/${locale}/products/${tr(found.slug, locale)}` : `/${locale}/guide/${tr(found.slug, locale)}`
        return response.redirect().status(301).toPath(target)
      }
      const redirect = await SlugRedirect.query().where('entity_type', 'product').where('old_slug', params.slug).orderBy('created_at', 'desc').first()
      const renamed = redirect ? await CatalogService.cardQuery().where('id', redirect.entityId).first() : null
      if (renamed) {
        const target = renamed.type === 'bundle' ? `/${locale}/products/${tr(renamed.slug, locale)}` : `/${locale}/guide/${tr(renamed.slug, locale)}`
        return response.redirect().status(301).toPath(target)
      }
      return notFound()
    }
    const [card] = await CatalogService.cards([product], locale)
    return inertia.render('content/guide', {
      product: card,
      usageHtml: renderMarkdown(tr(product.usageGuide, locale)),
      dryIntervalDays: product.dryIntervalDays,
      lifetimeDays: product.lifetimeDays,
      alternates: { vi: `/vi/guide/${product.slug.vi}`, en: `/en/guide/${product.slug.en}` },
    })
  }

  async proof({ i18n, inertia }: HttpContext) {
    const certificates = await Certificate.query().where('is_active', true).orderBy('sort_order')
    return inertia.render('content/proof', {
      certificates: certificates.map((c) => ({
        id: c.id,
        title: tr(c.title, i18n.locale),
        description: tr(c.description, i18n.locale),
        issuer: c.issuer,
        issuedOn: c.issuedOn?.toISODate() ?? null,
        image: imageUrl(c.imagePath, 800),
        file: c.filePath,
      })),
    })
  }

  async whereToBuy({ inertia }: HttpContext) {
    const retailers = await Retailer.query().where('is_active', true).orderBy('sort_order')
    return inertia.render('content/where_to_buy', {
      retailers: retailers.map((r) => ({
        id: r.id,
        type: r.type,
        name: r.name,
        address: r.address,
        phone: r.phone,
        url: r.url,
        mapUrl: r.mapUrl,
        province: r.provinceCode ? LocationService.provinceName(r.provinceCode) : null,
      })),
    })
  }

  async dealer({ inertia }: HttpContext) {
    return inertia.render('content/dealer', { provinces: LocationService.provinces() })
  }

  async business({ i18n, inertia }: HttpContext) {
    const page = await Page.query().whereRaw(`slug->>'vi' = ?`, [BUSINESS_SLUG.vi]).first()
    return inertia.render('content/business', {
      title: page ? tr(page.title, i18n.locale) : '',
      html: page ? renderMarkdown(tr(page.content, i18n.locale)) : '',
    })
  }

  private findBySlug<T extends typeof Page | typeof Post>(model: T, slug: string, locale: string) {
    return (model as typeof Page).query().where('is_active', true).whereRaw('slug->>? = ?', [locale, slug]).first() as Promise<InstanceType<T> | null>
  }

  /**
   * Slug cũ hoặc slug ngôn ngữ khác: chuyển hướng 301 về địa chỉ đúng
   */
  private async redirectOrNotFound(type: 'page' | 'post', slug: string, locale: string, prefix: string, response: HttpContext['response']) {
    const model = type === 'page' ? Page : Post
    const other = locale === 'vi' ? 'en' : 'vi'
    let target = await (model as typeof Page).query().where('is_active', true).whereRaw('slug->>? = ?', [other, slug]).first()
    if (!target) {
      const redirect = await SlugRedirect.query().where('entity_type', type).where('old_slug', slug).orderBy('created_at', 'desc').first()
      if (redirect) target = await (model as typeof Page).query().where('id', redirect.entityId).where('is_active', true).first()
    }
    if (target) return response.redirect().status(301).toPath(`/${locale}/${prefix}/${tr(target.slug, locale)}`)
    return notFound()
  }
}

/** Cắt mô tả ngắn từ nội dung khi trang chưa có meta description */
function plainExcerpt(text: string, max = 160) {
  const plain = text.replace(/[#*_`\[\]]/g, ' ').replace(/\s+/g, ' ').trim()
  return plain.length > max ? `${plain.slice(0, max - 1).trimEnd()}…` : plain
}
