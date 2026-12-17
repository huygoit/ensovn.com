import { BaseSchema } from '@adonisjs/lucid/schema'

/**
 * Token "ghi nhớ đăng nhập". Chỉ lưu hash, không lưu token gốc.
 */
export default class extends BaseSchema {
  async up() {
    this.schema.createTable('remember_me_tokens', (table) => {
      table.increments('id').notNullable()
      table.integer('tokenable_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.string('hash', 80).notNullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').notNullable()
      table.timestamp('expires_at').notNullable()
    })
  }

  async down() {
    this.schema.dropTable('remember_me_tokens')
  }
}
