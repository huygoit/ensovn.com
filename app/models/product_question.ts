import { ProductQuestionSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Product from '#models/product'

export default class ProductQuestion extends ProductQuestionSchema {
  @belongsTo(() => Product)
  declare product: BelongsTo<typeof Product>
}
