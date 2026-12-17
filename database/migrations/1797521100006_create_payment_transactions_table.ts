import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'payment_transactions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table
        .integer('order_id')
        .notNullable()
        .unsigned()
        .references('id')
        .inTable('orders')
        .onDelete('CASCADE')
      table.string('provider', 20).notNullable()
      // Mã tham chiếu gửi sang cổng thanh toán, unique để mỗi giao dịch chỉ xử lý một lần
      table.string('txn_ref', 50).notNullable().unique()
      table.integer('amount').notNullable()
      // pending | success | failed
      table.string('status', 20).notNullable().defaultTo('pending')
      table.jsonb('payload').nullable()

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
