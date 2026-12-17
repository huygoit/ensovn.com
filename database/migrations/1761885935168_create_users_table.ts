import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('users', (table) => {
      table.increments('id').notNullable()
      table.string('full_name').nullable()
      table.string('email', 254).notNullable().unique()
      table.string('phone', 20).nullable()
      // Tài khoản tạo qua Google có thể chưa có mật khẩu
      table.string('password').nullable()
      // Vai trò: customer | staff | admin
      table.string('role', 20).notNullable().defaultTo('customer')
      table.string('locale', 5).notNullable().defaultTo('vi')
      table.string('google_id').nullable().unique()
      table.timestamp('email_verified_at').nullable()
      table.boolean('marketing_opt_in').notNullable().defaultTo(false)
      // Mã bí mật TOTP đã mã hoá bằng APP_KEY
      table.text('two_factor_secret').nullable()
      table.boolean('two_factor_enabled').notNullable().defaultTo(false)
      table.boolean('is_blocked').notNullable().defaultTo(false)
      table.timestamp('last_login_at').nullable()

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    // Token dùng một lần: đặt lại mật khẩu, xác thực email
    this.schema.createTable('user_tokens', (table) => {
      table.increments('id').notNullable()
      table.integer('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE')
      // password_reset | email_verify
      table.string('type', 30).notNullable()
      // Chỉ lưu hash SHA-256 của token
      table.string('token_hash', 64).notNullable().unique()
      table.timestamp('expires_at').notNullable()
      table.timestamp('created_at').notNullable()
    })

    this.schema.createTable('addresses', (table) => {
      table.increments('id').notNullable()
      table.integer('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.string('full_name').notNullable()
      table.string('phone', 20).notNullable()
      table.integer('province_code').notNullable()
      table.integer('ward_code').notNullable()
      table.string('address_line').notNullable()
      table.boolean('is_default').notNullable().defaultTo(false)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable('addresses')
    this.schema.dropTable('user_tokens')
    this.schema.dropTable('users')
  }
}
