import { randomUUID } from 'node:crypto'
import { CartSchema } from '#database/schema'
import { beforeCreate, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import CartItem from '#models/cart_item'

export default class Cart extends CartSchema {
  static selfAssignPrimaryKey = true

  @hasMany(() => CartItem)
  declare items: HasMany<typeof CartItem>

  @beforeCreate()
  static assignId(cart: Cart) {
    cart.id = cart.id ?? randomUUID()
  }
}
