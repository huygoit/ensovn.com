import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'order_items'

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
      // Lưu lại tên, mã và giá tại thời điểm đặt để đơn cũ không đổi khi sửa sản phẩm
      table.string('product_name').notNullable()
      table.string('sku', 50).notNullable()
      table.integer('unit_price').notNullable()
      table.integer('quantity').notNullable()
      table.integer('line_total').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
