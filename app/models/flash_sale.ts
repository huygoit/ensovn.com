import { FlashSaleSchema } from '#database/schema'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import FlashSaleItem from '#models/flash_sale_item'

export default class FlashSale extends FlashSaleSchema {
  @hasMany(() => FlashSaleItem)
  declare items: HasMany<typeof FlashSaleItem>
}
