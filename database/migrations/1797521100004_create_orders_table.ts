import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'orders'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      // Mã đơn ngẫu nhiên hiển thị cho khách, không dùng id tự tăng để tránh bị dò
      table.string('code', 20).notNullable().unique()
      // Khách vãng lai thì để trống
      table
        .integer('user_id')
        .nullable()
        .unsigned()
        .references('id')
        .inTable('users')
        .onDelete('SET NULL')
      table.string('locale', 5).notNullable().defaultTo('vi')
      // pending | confirmed | shipping | delivered | cancelled | refunded
      table.string('status', 20).notNullable().defaultTo('pending')
      // cod | vnpay
      table.string('payment_method', 20).notNullable()
      // unpaid | paid | failed | refunded
      table.string('payment_status', 20).notNullable().defaultTo('unpaid')

      table.string('customer_name').notNullable()
      table.string('email', 254).notNullable()
      table.string('phone', 20).notNullable()
      // Địa chỉ theo mô hình hành chính 2 cấp: tỉnh/thành và phường/xã
      table.string('province').notNullable()
      table.string('ward').notNullable()
      table.string('address_line').notNullable()
      table.string('note', 1000).nullable()

      table.integer('subtotal').notNullable()
      table.integer('shipping_fee').notNullable().defaultTo(0)
      table.integer('discount').notNullable().defaultTo(0)
      table.integer('total').notNullable()

      table.index(['email'])
      table.index(['phone'])
      table.index(['status'])

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
