import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'product_translations'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table
        .integer('product_id')
        .notNullable()
        .unsigned()
        .references('id')
        .inTable('products')
        .onDelete('CASCADE')
      table.string('locale', 5).notNullable()
      table.string('name').notNullable()
      table.string('slug').notNullable()
      table.string('short_description', 500).nullable()
      table.text('description').nullable()
      // Hướng dẫn sử dụng và sấy khô, hiển thị ở trang mở từ mã QR trên bao bì
      table.text('usage_guide').nullable()
      table.string('meta_title').nullable()
      table.string('meta_description', 500).nullable()

      table.unique(['product_id', 'locale'])
      table.unique(['locale', 'slug'])

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
