import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import type { LucidModel } from '@adonisjs/lucid/types/model'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { DbRememberMeTokensProvider } from '@adonisjs/auth/session'
import Address from '#models/address'
import Order from '#models/order'
import Wishlist from '#models/wishlist'

export default class User extends compose(UserSchema, withAuthFinder(hash)) {
  static rememberMeTokens: DbRememberMeTokensProvider<LucidModel>

  @hasMany(() => Address)
  declare addresses: HasMany<typeof Address>

  @hasMany(() => Order)
  declare orders: HasMany<typeof Order>

  @hasMany(() => Wishlist)
  declare wishlists: HasMany<typeof Wishlist>

  get isStaff() {
    return this.role === 'staff' || this.role === 'admin'
  }

  get initials() {
    const [first, last] = this.fullName ? this.fullName.split(' ') : this.email.split('@')
    if (first && last) {
      return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
    }
    return `${first.slice(0, 2)}`.toUpperCase()
  }
}

User.rememberMeTokens = DbRememberMeTokensProvider.forModel(User)
