import Category from '#models/category'
import Page from '#models/page'
import { tr } from '#services/i18n_helpers'

type Cached<T> = { value: T; expiresAt: number }
const TTL = 60_000
let categoriesCache: Cached<Category[]> | null = null
let pagesCache: Cached<Page[]> | null = null

/**
 * Dữ liệu menu và footer dùng ở mọi trang, cache trong bộ nhớ 60 giây
 */
export default class NavigationService {
  static async categories(locale: string) {
    if (!categoriesCache || categoriesCache.expiresAt < Date.now()) {
      const value = await Category.query().where('is_active', true).orderBy('sort_order')
      categoriesCache = { value, expiresAt: Date.now() + TTL }
    }
    return categoriesCache.value.map((c) => ({
      id: c.id,
      name: tr(c.name, locale),
      slug: tr(c.slug, locale),
      icon: c.icon,
    }))
  }

  static async footerPages(locale: string) {
    if (!pagesCache || pagesCache.expiresAt < Date.now()) {
      const value = await Page.query().where('is_active', true).where('show_in_footer', true).orderBy('sort_order')
      pagesCache = { value, expiresAt: Date.now() + TTL }
    }
    return pagesCache.value.map((p) => ({ type: p.type, title: tr(p.title, locale), slug: tr(p.slug, locale) }))
  }

  static clear() {
    categoriesCache = null
    pagesCache = null
  }
}
