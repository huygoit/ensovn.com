import { FlashSaleItemSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import FlashSale from '#models/flash_sale'
import ProductVariant from '#models/product_variant'

export default class FlashSaleItem extends FlashSaleItemSchema {
  @belongsTo(() => FlashSale)
  declare flashSale: BelongsTo<typeof FlashSale>

  @belongsTo(() => ProductVariant, { foreignKey: 'variantId' })
  declare variant: BelongsTo<typeof ProductVariant>
}
