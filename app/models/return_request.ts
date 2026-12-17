import { ReturnRequestSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Order from '#models/order'

export default class ReturnRequest extends ReturnRequestSchema {
  @belongsTo(() => Order)
  declare order: BelongsTo<typeof Order>
}
