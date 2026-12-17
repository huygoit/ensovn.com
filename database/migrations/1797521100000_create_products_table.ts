import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'products'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('sku', 50).notNullable().unique()
      // Loại: single (sản phẩm lẻ) | bundle (combo gồm nhiều sản phẩm lẻ)
      table.string('type', 20).notNullable().defaultTo('single')
      // Giá tính bằng VND, không có phần thập phân
      table.integer('price').notNullable()
      table.integer('compare_at_price').nullable()
      // Tồn kho chỉ áp dụng cho sản phẩm lẻ, combo tính theo thành phần
      table.integer('stock').notNullable().defaultTo(0)
      table.integer('weight_grams').notNullable().defaultTo(0)
      // Chu kỳ chăm sóc dùng để sinh lịch nhắc sấy khô và thay hạt
      table.integer('dry_interval_days').nullable()
      table.integer('lifetime_days').nullable()
      table.boolean('is_active').notNullable().defaultTo(true)
      table.integer('sort_order').notNullable().defaultTo(0)

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
