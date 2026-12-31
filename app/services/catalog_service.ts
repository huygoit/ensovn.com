import { DateTime } from 'luxon'
import Product from '#models/product'
import Category from '#models/category'
import ProductVariant from '#models/product_variant'
import FlashSaleItem from '#models/flash_sale_item'
import FlashSale from '#models/flash_sale'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import { tr } from '#services/i18n_helpers'
import { plainMarkdown } from '#services/markdown'

export type FlashPrice = {
  flashSaleItemId: number
  salePrice: number
  quantityLimit: number
  soldCount: number
  perOrderLimit: number
  endsAt: string
}

/**
 * Ảnh upload được lưu nhiều kích thước WebP, ảnh mẫu tĩnh thì dùng nguyên đường dẫn
 */
export function imageUrl(path: string | null | undefined, size: 400 | 800 | 1200 = 800) {
  if (!path) return null
  if (path.startsWith('/') || path.startsWith('http')) return path
  return `/uploads/${path}-${size}.webp`
}

export default class CatalogService {
  /**
   * Giá flash sale đang hiệu lực, chỉ tính các suất còn lại
   */
  static async flashPrices(variantIds?: number[]): Promise<Map<number, FlashPrice>> {
    const now = DateTime.now().toSQL()
    const query = FlashSaleItem.query()
      .whereRaw('sold_count < quantity_limit')
      .whereHas('flashSale', (q) => {
        q.where('is_active', true).where('starts_at', '<=', now!).where('ends_at', '>', now!)
      })
      .preload('flashSale')
    if (variantIds) query.whereIn('variant_id', variantIds)

    const map = new Map<number, FlashPrice>()
    for (const item of await query) {
      const current = map.get(item.variantId)
      if (current && current.salePrice <= item.salePrice) continue
      map.set(item.variantId, {
        flashSaleItemId: item.id,
        salePrice: item.salePrice,
        quantityLimit: item.quantityLimit,
        soldCount: item.soldCount,
        perOrderLimit: item.perOrderLimit,
        endsAt: item.flashSale.endsAt.toISO()!,
      })
    }
    return map
  }

  /**
   * Truy vấn cơ sở cho thẻ sản phẩm, nạp sẵn biến thể, ảnh và thành phần combo
   */
  static cardQuery(): ModelQueryBuilderContract<typeof Product, Product> {
    return Product.query()
      .where('is_active', true)
      .preload('variants', (q) => q.where('is_active', true).orderBy('sort_order'))
      .preload('images', (q) => q.orderBy('sort_order'))
      .preload('category')
      .preload('bundleItems', (q) => q.preload('variant'))
  }

  /**
   * Tồn kho khả dụng của biến thể; combo tính theo thành phần ít nhất
   */
  static availableStock(product: Product, variant: ProductVariant) {
    if (product.type !== 'bundle') return variant.stock
    if (!product.bundleItems?.length) return 0
    return Math.min(...product.bundleItems.map((i) => Math.floor(i.variant.stock / i.quantity)))
  }

  static defaultVariant(product: Product) {
    return product.variants.find((v) => v.isDefault) ?? product.variants[0]
  }

  static toCard(product: Product, locale: string, flash: Map<number, FlashPrice>) {
    const variant = this.defaultVariant(product)
    const flashPrice = variant ? flash.get(variant.id) : undefined
    const price = flashPrice?.salePrice ?? variant?.price ?? 0
    const compareAt = flashPrice ? variant!.price : variant?.compareAtPrice ?? null

    return {
      id: product.id,
      type: product.type,
      slug: tr(product.slug, locale),
      name: tr(product.name, locale),
      shortDescription: plainMarkdown(tr(product.shortDescription, locale)),
      category: product.category ? tr(product.category.name, locale) : null,
      icon: product.category?.icon ?? 'package',
      image: imageUrl(product.images[0]?.path, 400),
      hoverImage: imageUrl(product.images[1]?.path, 400),
      variantId: variant?.id ?? null,
      variantCount: product.variants.length,
      price,
      compareAtPrice: compareAt && compareAt > price ? compareAt : null,
      flash: flashPrice ?? null,
      ratingAvg: Number(product.ratingAvg),
      ratingCount: product.ratingCount,
      soldCount: product.soldCount,
      inStock: variant ? this.availableStock(product, variant) > 0 : false,
    }
  }

  static async cards(products: Product[], locale: string) {
    const flash = await this.flashPrices(products.flatMap((p) => p.variants.map((v) => v.id)))
    return products.map((p) => this.toCard(p, locale, flash))
  }

  /**
   * Chương trình flash sale đang chạy kèm thẻ sản phẩm theo đúng biến thể giảm giá.
   * Không có chương trình hoặc đã bán hết suất thì trả về null để ẩn khối.
   */
  static async activeFlashSale(locale: string) {
    const now = DateTime.now().toSQL()!
    const sale = await FlashSale.query()
      .where('is_active', true)
      .where('starts_at', '<=', now)
      .where('ends_at', '>', now)
      .orderBy('ends_at')
      .preload('items', (q) => q.preload('variant'))
      .first()
    if (!sale || !sale.items.length) return null

    const products = await this.cardQuery().whereIn('id', [...new Set(sale.items.map((i) => i.variant.productId))])
    const productMap = new Map(products.map((p) => [p.id, p]))
    const cards = sale.items
      .filter((item) => productMap.has(item.variant.productId) && item.variant.isActive)
      .map((item) => {
        const product = productMap.get(item.variant.productId)!
        const card = this.toCard(product, locale, new Map())
        const soldOut = item.soldCount >= item.quantityLimit
        return {
          ...card,
          name: product.variants.length > 1 ? `${card.name} - ${tr(item.variant.label, locale)}` : card.name,
          variantId: item.variant.id,
          price: soldOut ? item.variant.price : item.salePrice,
          compareAtPrice: soldOut ? item.variant.compareAtPrice : item.variant.price,
          inStock: !soldOut && this.availableStock(product, item.variant) > 0,
          flash: {
            flashSaleItemId: item.id,
            salePrice: item.salePrice,
            quantityLimit: item.quantityLimit,
            soldCount: item.soldCount,
            perOrderLimit: item.perOrderLimit,
            endsAt: sale.endsAt.toISO()!,
          },
        }
      })
    if (!cards.length) return null
    return { name: tr(sale.name, locale), endsAt: sale.endsAt.toISO()!, products: cards }
  }

  /**
   * Tìm sản phẩm theo slug của ngôn ngữ hiện tại
   */
  static findBySlug(slug: string, locale: string) {
    return this.cardQuery().whereRaw('slug->>? = ?', [locale, slug]).first()
  }

  /**
   * Đổi slug danh mục hoặc sản phẩm sang đúng ngôn ngữ đang xem
   */
  static async localizePath(link: string | null, locale: string) {
    if (!link) return null
    const match = /^\/products\/([^/?#]+)$/.exec(link)
    if (!match) return link
    const slug = match[1]
    const category = await Category.query()
      .where('is_active', true)
      .where((qb) => qb.whereRaw(`slug->>'vi' = ?`, [slug]).orWhereRaw(`slug->>'en' = ?`, [slug]))
      .first()
    if (category) return `/products/${tr(category.slug, locale)}`
    const product = await Product.query()
      .where('is_active', true)
      .where((qb) => qb.whereRaw(`slug->>'vi' = ?`, [slug]).orWhereRaw(`slug->>'en' = ?`, [slug]))
      .first()
    if (product) return `/products/${tr(product.slug, locale)}`
    return link
  }
}

export type ProductCard = ReturnType<typeof CatalogService.toCard>
