import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import Product from '#models/product'
import ProductVariant from '#models/product_variant'
import ProductImage from '#models/product_image'
import Category from '#models/category'
import BundleItem from '#models/bundle_item'
import ImageService, { IMAGE_RULES } from '#services/image_service'
import { imageUrl } from '#services/catalog_service'
import { productValidator } from '#validators/admin'
import { flashOk, log, paginate, rememberSlug, uniqueCatalogSlug, vi } from '#controllers/admin/helpers'
import type { Translatable } from '#database/json_column'
import QRCode from 'qrcode'
import env from '#start/env'
import vine from '@vinejs/vine'

const imageValidator = vine.create({ image: vine.file(IMAGE_RULES) })

const pair = (data: Record<string, unknown>, name: string): Translatable => ({
  vi: String(data[`${name}_vi`] ?? ''),
  en: String(data[`${name}_en`] ?? '') || String(data[`${name}_vi`] ?? ''),
})

const pairOrNull = (data: Record<string, unknown>, name: string): Translatable | null => {
  const value = pair(data, name)
  return value.vi || value.en ? value : null
}

export default class AdminProductsController {
  async index(ctx: HttpContext) {
    const q = ctx.request.input('q', '')
    const category = String(ctx.request.input('category', ''))
    const query = Product.query().preload('variants').preload('category').orderBy('sort_order').orderBy('id', 'desc')
    if (q) query.whereRaw("unaccent(name->>'vi') ilike unaccent(?)", [`%${q}%`])
    const categoryId = Number(category)
    if (category && Number.isInteger(categoryId) && categoryId > 0) query.where('category_id', categoryId)
    const [{ data, meta }, categories] = await Promise.all([paginate(query, ctx), Category.query().orderBy('sort_order')])
    return ctx.inertia.render('admin/products/index', {
      products: data.map((p) => ({
        id: p.id,
        name: vi(p.name),
        slug: p.slug.vi,
        type: p.type,
        isActive: p.isActive,
        category: p.category ? vi(p.category.name) : null,
        price: p.variants.find((v) => v.isDefault)?.price ?? p.variants[0]?.price ?? 0,
        stock: p.type === 'bundle' ? null : p.variants.reduce((s, v) => s + v.stock, 0),
        soldCount: p.soldCount,
      })),
      meta,
      categories: categories.map((c) => ({ id: c.id, name: vi(c.name) })),
      filters: { category },
    })
  }

  async create(ctx: HttpContext) {
    return ctx.inertia.render('admin/products/form', await this.formData())
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(productValidator)
    const slug = await this.slugs(data as never, null)
    const product = await db.transaction(async (trx) => {
      const created = await Product.create({ ...this.attributes(data as never), slug }, { client: trx })
      await this.syncVariants(created, data.variants, trx)
      if (created.type === 'bundle') await this.syncBundle(created, data.bundleItems ?? [], trx)
      return created
    })
    await log(ctx, 'product.create', { type: 'product', id: product.id })
    flashOk(ctx, 'Đã thêm sản phẩm')
    return ctx.response.redirect(`/admin/products/${product.id}/edit`)
  }

  async edit(ctx: HttpContext) {
    const product = await Product.query()
      .where('id', ctx.params.id)
      .preload('variants', (q) => q.orderBy('sort_order'))
      .preload('images', (q) => q.orderBy('sort_order'))
      .preload('bundleItems')
      .firstOrFail()
    return ctx.inertia.render('admin/products/form', {
      ...(await this.formData()),
      product: {
        id: product.id,
        type: product.type,
        categoryId: product.categoryId,
        isActive: product.isActive,
        isFeatured: product.isFeatured,
        dryIntervalDays: product.dryIntervalDays,
        lifetimeDays: product.lifetimeDays,
        sortOrder: product.sortOrder,
        name: product.name,
        slug: product.slug,
        shortDescription: product.shortDescription,
        description: product.description,
        usageGuide: product.usageGuide,
        metaTitle: product.metaTitle,
        metaDescription: product.metaDescription,
        specs: product.specs ?? [],
        variants: product.variants.map((v) => ({
          id: v.id,
          sku: v.sku,
          label: v.label,
          price: v.price,
          compareAtPrice: v.compareAtPrice,
          stock: v.stock,
          weightGrams: v.weightGrams,
          lowStockThreshold: v.lowStockThreshold,
          isActive: v.isActive,
          isDefault: v.isDefault,
        })),
        bundleItems: product.bundleItems.map((b) => ({ variantId: b.variantId, quantity: b.quantity })),
        images: product.images.map((i) => ({ id: i.id, url: imageUrl(i.path, 400), sortOrder: i.sortOrder })),
        qr: await QRCode.toDataURL(`${env.get('APP_URL').replace(/\/$/, '')}/vi/products/${product.slug.vi}`, { margin: 1, width: 240 }),
      },
    })
  }

  async update(ctx: HttpContext) {
    const product = await Product.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(productValidator)
    const before = product.slug
    const slug = await this.slugs(data as never, product.id)
    await db.transaction(async (trx) => {
      product.useTransaction(trx).merge({ ...this.attributes(data as never), slug })
      await product.save()
      await this.syncVariants(product, data.variants, trx)
      await BundleItem.query({ client: trx }).where('bundle_id', product.id).delete()
      if (product.type === 'bundle') await this.syncBundle(product, data.bundleItems ?? [], trx)
    })
    await rememberSlug('product', product.id, before, slug)
    await log(ctx, 'product.update', { type: 'product', id: product.id })
    flashOk(ctx, 'Đã cập nhật sản phẩm')
    return ctx.response.redirect().back()
  }

  /**
   * Nhân bản sản phẩm nguồn: nội dung, quy cách, combo, ảnh.
   * Bản sao ẩn, tồn kho 0, SKU/slug mới để không đụng hàng đang bán.
   */
  async clone(ctx: HttpContext) {
    const source = await Product.query()
      .where('id', ctx.params.id)
      .preload('variants', (q) => q.orderBy('sort_order'))
      .preload('images', (q) => q.orderBy('sort_order'))
      .preload('bundleItems')
      .firstOrFail()

    const name = {
      vi: `${source.name.vi} (bản sao)`,
      en: `${source.name.en || source.name.vi} (copy)`,
    }
    const slug = {
      vi: await uniqueCatalogSlug(name.vi, 'vi'),
      en: await uniqueCatalogSlug(name.en, 'en'),
    }

    const product = await db.transaction(async (trx) => {
      const created = await Product.create(
        {
          name,
          slug,
          shortDescription: source.shortDescription,
          description: source.description,
          usageGuide: source.usageGuide,
          metaTitle: source.metaTitle,
          metaDescription: source.metaDescription,
          categoryId: source.categoryId,
          type: source.type,
          isActive: false,
          isFeatured: false,
          dryIntervalDays: source.dryIntervalDays,
          lifetimeDays: source.lifetimeDays,
          sortOrder: source.sortOrder,
          specs: source.specs,
          soldCount: 0,
          ratingAvg: '0',
          ratingCount: 0,
        },
        { client: trx }
      )

      for (const [index, variant] of source.variants.entries()) {
        await ProductVariant.create(
          {
            productId: created.id,
            sku: await this.uniqueSku(variant.sku, trx),
            label: variant.label,
            price: variant.price,
            compareAtPrice: variant.compareAtPrice,
            stock: 0,
            weightGrams: variant.weightGrams,
            lowStockThreshold: variant.lowStockThreshold,
            isActive: variant.isActive,
            isDefault: variant.isDefault,
            sortOrder: index,
          },
          { client: trx }
        )
      }

      if (created.type === 'bundle') {
        for (const item of source.bundleItems) {
          await BundleItem.create({ bundleId: created.id, variantId: item.variantId, quantity: item.quantity }, { client: trx })
        }
      }

      return created
    })

    for (const image of source.images) {
      const path = await ImageService.copy(image.path, 'products')
      if (path) await ProductImage.create({ productId: product.id, path, sortOrder: image.sortOrder })
    }

    await log(ctx, 'product.clone', { type: 'product', id: product.id }, { sourceId: source.id })
    flashOk(ctx, 'Đã nhân bản sản phẩm. Bản sao đang ẩn, hãy kiểm tra rồi bật bán.')
    return ctx.response.redirect(`/admin/products/${product.id}/edit`)
  }

  async destroy(ctx: HttpContext) {
    const product = await Product.findOrFail(ctx.params.id)
    const images = await ProductImage.query().where('product_id', product.id)
    await product.delete()
    for (const image of images) await ImageService.remove(image.path)
    await log(ctx, 'product.delete', { type: 'product', id: product.id })
    flashOk(ctx, 'Đã xoá sản phẩm')
    return ctx.response.redirect('/admin/products')
  }

  async uploadImage(ctx: HttpContext) {
    const product = await Product.findOrFail(ctx.params.id)
    const { image } = await ctx.request.validateUsing(imageValidator)
    const path = await ImageService.store(image, 'products')
    const last = await ProductImage.query().where('product_id', product.id).orderBy('sort_order', 'desc').first()
    await ProductImage.create({ productId: product.id, path, sortOrder: (last?.sortOrder ?? 0) + 1 })
    flashOk(ctx, 'Đã thêm ảnh')
    return ctx.response.redirect().back()
  }

  async deleteImage(ctx: HttpContext) {
    const image = await ProductImage.query().where('id', ctx.params.imageId).where('product_id', ctx.params.id).firstOrFail()
    await image.delete()
    await ImageService.remove(image.path)
    flashOk(ctx, 'Đã xoá ảnh')
    return ctx.response.redirect().back()
  }

  private async formData() {
    const categories = await Category.query().orderBy('sort_order')
    const componentVariants = await ProductVariant.query()
      .where('is_active', true)
      .whereHas('product', (q) => q.where('type', 'single'))
      .preload('product')
      .orderBy('product_id')
    const sourceProducts = await Product.query().orderBy('sort_order').orderBy('id', 'desc')
    return {
      product: null,
      categories: categories.map((c) => ({ id: c.id, name: vi(c.name) })),
      componentVariants: componentVariants.map((v) => ({ id: v.id, name: `${vi(v.product.name)} · ${vi(v.label)} (${v.sku})` })),
      sourceProducts: sourceProducts.map((p) => ({ id: p.id, name: vi(p.name) })),
    }
  }

  private async uniqueSku(sku: string, trx: Parameters<Product['useTransaction']>[0]) {
    const suffix = '-COPY'
    const base = `${sku.slice(0, Math.max(1, 50 - suffix.length))}${suffix}`
    for (let i = 0; i < 100; i++) {
      const candidate = i === 0 ? base : `${base}${i + 1}`.slice(0, 50)
      if (!(await ProductVariant.query({ client: trx }).where('sku', candidate).first())) return candidate
    }
    return `${base.slice(0, 40)}-${Date.now()}`.slice(0, 50)
  }

  private attributes(data: Awaited<ReturnType<typeof productValidator.validate>>) {
    return {
      name: pair(data as never, 'name'),
      shortDescription: pairOrNull(data as never, 'shortDescription'),
      description: pairOrNull(data as never, 'description'),
      usageGuide: pairOrNull(data as never, 'usageGuide'),
      metaTitle: pairOrNull(data as never, 'metaTitle'),
      metaDescription: pairOrNull(data as never, 'metaDescription'),
      categoryId: data.categoryId ?? null,
      type: data.type,
      isActive: Boolean(data.isActive),
      isFeatured: Boolean(data.isFeatured),
      dryIntervalDays: data.dryIntervalDays ?? null,
      lifetimeDays: data.lifetimeDays ?? null,
      sortOrder: data.sortOrder ?? 0,
      specs: (data.specs ?? [])
        .filter((s) => s.label_vi && s.value_vi)
        .map((s) => ({ label: { vi: s.label_vi, en: s.label_en || s.label_vi }, value: { vi: s.value_vi, en: s.value_en || s.value_vi } })),
    }
  }

  private async slugs(data: Record<string, unknown>, ignoreId: number | null) {
    const ignore = { productId: ignoreId ?? undefined }
    const viSlug = await uniqueCatalogSlug(String(data.slug_vi || data.name_vi), 'vi', ignore)
    const enSlug = await uniqueCatalogSlug(String(data.slug_en || data.name_en || data.name_vi), 'en', ignore)
    return { vi: viSlug, en: enSlug }
  }

  private async syncVariants(product: Product, variants: { id?: number; sku: string; label_vi: string; label_en?: string | null; price: number; compareAtPrice?: number | null; weightGrams?: number; lowStockThreshold?: number; isActive?: boolean; isDefault?: boolean }[], trx: Parameters<Product['useTransaction']>[0]) {
    const kept = new Set<number>()
    let hasDefault = variants.some((v) => v.isDefault)
    for (const [index, input] of variants.entries()) {
      const values = {
        sku: input.sku,
        label: { vi: input.label_vi, en: input.label_en || input.label_vi },
        price: input.price,
        compareAtPrice: input.compareAtPrice ?? null,
        weightGrams: input.weightGrams ?? 0,
        lowStockThreshold: input.lowStockThreshold ?? 5,
        isActive: input.isActive !== false,
        isDefault: hasDefault ? Boolean(input.isDefault) : index === 0,
        sortOrder: index,
      }
      if (!hasDefault && index === 0) hasDefault = true
      if (input.id) {
        const variant = await ProductVariant.query({ client: trx }).where('id', input.id).where('product_id', product.id).first()
        if (variant) {
          variant.useTransaction(trx).merge(values)
          await variant.save()
          kept.add(variant.id)
          continue
        }
      }
      const created = await ProductVariant.create({ ...values, productId: product.id, stock: 0 }, { client: trx })
      kept.add(created.id)
    }
    // Biến thể đã có đơn hàng thì không xoá được, chỉ ẩn đi
    const removed = await ProductVariant.query({ client: trx }).where('product_id', product.id).whereNotIn('id', [...kept])
    for (const variant of removed) {
      try {
        await variant.delete()
      } catch {
        variant.isActive = false
        await variant.save()
      }
    }
  }

  private async syncBundle(product: Product, items: { variantId: number; quantity: number }[], trx: Parameters<Product['useTransaction']>[0]) {
    for (const item of items) {
      await BundleItem.create({ bundleId: product.id, variantId: item.variantId, quantity: item.quantity }, { client: trx })
    }
  }
}
