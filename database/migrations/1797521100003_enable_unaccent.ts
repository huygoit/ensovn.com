import { BaseSchema } from '@adonisjs/lucid/schema'

/**
 * Tìm kiếm tiếng Việt không dấu: "tu lanh" khớp "Tủ lạnh"
 */
export default class extends BaseSchema {
  async up() {
    this.schema.raw('CREATE EXTENSION IF NOT EXISTS unaccent')
  }

  async down() {
    this.schema.raw('DROP EXTENSION IF EXISTS unaccent')
  }
}
