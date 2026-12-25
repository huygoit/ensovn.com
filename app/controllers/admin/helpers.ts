import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import type { BaseModel } from '@adonisjs/lucid/orm'
import type { Translatable } from '#database/json_column'
import { slugify, tr } from '#services/i18n_helpers'
import SlugRedirect from '#models/slug_redirect'
import Category from '#models/category'
import Product from '#models/product'
import NavigationService from '#services/navigation_service'
import AuditService from '#services/audit_service'

type Model = typeof BaseModel

/**
 * Phân trang chuẩn cho các danh sách trong trang quản trị
 */
export async function paginate<T extends Model>(
  query: ModelQueryBuilderContract<T, InstanceType<T>>,
  ctx: HttpContext,
  perPage = 20
) {
  const page = ctx.request.input('page', 1)
  const result = await query.paginate(page, perPage)
  return { data: result.all() as InstanceType<T>[], meta: result.getMeta() }
}

/**
 * Lưu slug cũ khi đổi đường dẫn để trang cũ vẫn chuyển hướng 301
 */
export async function rememberSlug(entityType: string, entityId: number, before: Translatable, after: Translatable) {
  for (const locale of ['vi', 'en'] as const) {
    const old = before[locale]
    if (old && old !== after[locale]) {
      const exists = await SlugRedirect.query()
        .where({ entityType, entityId, locale, oldSlug: old })
        .first()
      if (!exists) await SlugRedirect.create({ entityType, entityId, locale, oldSlug: old })
    }
  }
  NavigationService.clear()
}

/**
 * Tạo slug duy nhất từ tên, thêm hậu tố số nếu đã có
 */
export async function uniqueSlug(model: Model, text: string, column = 'slug', locale = 'vi', ignoreId?: number) {
  const base = slugify(text) || 'muc'
  for (let i = 0; i < 100; i++) {
    const candidate = i === 0 ? base : `${base}-${i + 1}`
    const query = (model as any).query().whereRaw(`${column}->>? = ?`, [locale, candidate])
    if (ignoreId) query.whereNot('id', ignoreId)
    if (!(await query.first())) return candidate
  }
  return `${base}-${Date.now()}`
}

/**
 * Danh mục và sản phẩm dùng chung /products/:slug nên slug không được trùng nhau
 */
export async function catalogSlugTaken(slug: string, locale: string, ignore?: { productId?: number; categoryId?: number }) {
  const productQuery = Product.query().whereRaw('slug->>? = ?', [locale, slug])
  if (ignore?.productId) productQuery.whereNot('id', ignore.productId)
  if (await productQuery.first()) return true

  const categoryQuery = Category.query().whereRaw('slug->>? = ?', [locale, slug])
  if (ignore?.categoryId) categoryQuery.whereNot('id', ignore.categoryId)
  return Boolean(await categoryQuery.first())
}

export async function uniqueCatalogSlug(text: string, locale: string, ignore?: { productId?: number; categoryId?: number }) {
  const base = slugify(text) || 'muc'
  if (!(await catalogSlugTaken(base, locale, ignore))) return base
  for (let i = 2; i < 100; i++) {
    const candidate = `${base}-${i}`
    if (!(await catalogSlugTaken(candidate, locale, ignore))) return candidate
  }
  return `${base}-${Date.now()}`
}

export function vi(value: Translatable | null | undefined) {
  return tr(value, 'vi')
}

/**
 * Chuỗi rỗng từ ô nhập ngày giờ thành null
 */
export function parseDateTime(value: string | null | undefined) {
  if (!value) return null
  return DateTime.fromISO(value)
}

export function flashOk(ctx: HttpContext, message: string) {
  ctx.session.flash('success', message)
}

export function log(ctx: HttpContext, action: string, entity?: { type: string; id: number } | null, data?: Record<string, unknown>) {
  return AuditService.log(ctx, action, entity, data)
}
