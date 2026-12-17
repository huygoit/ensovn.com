import { OrderSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import OrderItem from '#models/order_item'
import OrderStatusHistory from '#models/order_status_history'
import PaymentTransaction from '#models/payment_transaction'
import ReturnRequest from '#models/return_request'

export const ORDER_STATUSES = [
  'pending',
  'confirmed',
  'shipping',
  'delivered',
  'cancelled',
  'failed_delivery',
  'returned',
] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]

/**
 * Các bước chuyển trạng thái hợp lệ
 */
export const ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['shipping', 'cancelled'],
  shipping: ['delivered', 'failed_delivery'],
  delivered: ['returned'],
  failed_delivery: ['shipping', 'cancelled'],
  cancelled: [],
  returned: [],
}

export default class Order extends OrderSchema {
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @hasMany(() => OrderItem)
  declare items: HasMany<typeof OrderItem>

  @hasMany(() => OrderStatusHistory)
  declare histories: HasMany<typeof OrderStatusHistory>

  @hasMany(() => PaymentTransaction)
  declare transactions: HasMany<typeof PaymentTransaction>

  @hasMany(() => ReturnRequest)
  declare returnRequests: HasMany<typeof ReturnRequest>

  /**
   * Khách chỉ được tự huỷ khi đơn chưa được xác nhận
   */
  get canCustomerCancel() {
    return this.status === 'pending'
  }
}
