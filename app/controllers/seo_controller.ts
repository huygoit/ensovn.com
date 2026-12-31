import type { HttpContext } from '@adonisjs/core/http'
import env from '#start/env'
import Product from '#models/product'
import Category from '#models/category'
import Page from '#models/page'
import Post from '#models/post'
import type { Translatable } from '#database/json_column'
import { DateTime } from 'luxon'

const BUSINESS_PAGE_SLUG = 'giai-phap-doanh-nghiep'

const STATIC_PATHS = ['', '/products', '/guide', '/proof', '/where-to-buy', '/blog', '/faq', '/dealer', '/business', '/track-order']

const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export default class SeoController {
  /**
   * Sitemap có khai báo hreflang cho cả hai ngôn ngữ
   */
  async sitemap({ response }: HttpContext) {
    const base = env.get('APP_URL').replace(/\/$/, '')
    const entries: { vi: string; en: string; lastmod?: string }[] = STATIC_PATHS.map((p) => ({ vi: `/vi${p}`, en: `/en${p}` }))

    const add = (prefix: string, slug: Translatable, updatedAt?: string | null) =>
      entries.push({ vi: `/vi${prefix}${slug.vi}`, en: `/en${prefix}${slug.en}`, lastmod: updatedAt ?? undefined })

    const [products, categories, pages, posts] = await Promise.all([
      Product.query().where('is_active', true),
      Category.query().where('is_active', true),
      Page.query().where('is_active', true),
      Post.query().where('is_active', true).whereNotNull('published_at').where('published_at', '<=', DateTime.now().toSQL()!),
    ])
    for (const p of products) {
      add('/products/', p.slug, p.updatedAt?.toISODate())
      if (p.type === 'single') add('/guide/', p.slug, p.updatedAt?.toISODate())
    }
    for (const c of categories) add('/products/', c.slug, c.updatedAt?.toISODate())
    for (const p of pages) {
      if (p.slug.vi === BUSINESS_PAGE_SLUG) continue
      add('/pages/', p.slug, p.updatedAt?.toISODate())
    }
    for (const p of posts) add('/blog/', p.slug, p.updatedAt?.toISODate())

    const urls = entries.flatMap((e) =>
      (['vi', 'en'] as const).map(
        (lang) => `  <url>
    <loc>${escapeXml(base + e[lang])}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ''}
    <xhtml:link rel="alternate" hreflang="vi" href="${escapeXml(base + e.vi)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(base + e.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(base + e.vi)}"/>
  </url>`
      )
    )

    response.header('content-type', 'application/xml; charset=utf-8')
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`
  }

  robots({ response }: HttpContext) {
    const base = env.get('APP_URL').replace(/\/$/, '')
    response.header('content-type', 'text/plain; charset=utf-8')
    return [
      'User-agent: *',
      'Disallow: /admin',
      'Disallow: /*/checkout',
      'Disallow: /*/cart',
      'Disallow: /*/account',
      'Disallow: /*/orders/',
      'Disallow: /*/search/',
      'Disallow: /payment/',
      '',
      `Sitemap: ${base}/sitemap.xml`,
    ].join('\n')
  }
}
