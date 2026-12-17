import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'care_reminders'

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
      table
        .integer('product_id')
        .nullable()
        .unsigned()
        .references('id')
        .inTable('products')
        .onDelete('SET NULL')
      // dry (nhắc sấy khô) | replace (nhắc thay hạt mới)
      table.string('type', 20).notNullable()
      table.string('email', 254).notNullable()
      table.string('locale', 5).notNullable().defaultTo('vi')
      table.timestamp('due_at').notNullable()
      table.timestamp('sent_at').nullable()
      // Khách bấm huỷ nhận nhắc qua link trong email
      table.timestamp('cancelled_at').nullable()

      table.index(['due_at', 'sent_at'])

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
