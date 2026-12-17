import { ProductSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Category from '#models/category'
import ProductVariant from '#models/product_variant'
import ProductImage from '#models/product_image'
import BundleItem from '#models/bundle_item'
import Review from '#models/review'

export default class Product extends ProductSchema {
  @belongsTo(() => Category)
  declare category: BelongsTo<typeof Category>

  @hasMany(() => ProductVariant)
  declare variants: HasMany<typeof ProductVariant>

  @hasMany(() => ProductImage)
  declare images: HasMany<typeof ProductImage>

  @hasMany(() => BundleItem, { foreignKey: 'bundleId' })
  declare bundleItems: HasMany<typeof BundleItem>

  @hasMany(() => Review)
  declare reviews: HasMany<typeof Review>
}
