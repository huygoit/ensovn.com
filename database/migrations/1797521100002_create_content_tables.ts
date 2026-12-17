import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    // Cấu hình dạng khoá - giá trị, admin sửa được mà không cần sửa code
    this.schema.createTable('settings', (table) => {
      table.string('key', 100).primary()
      table.jsonb('value').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('banners', (table) => {
      table.increments('id').notNullable()
      // hero (slider trang chủ) | promo (dải khuyến mãi)
      table.string('position', 20).notNullable().defaultTo('hero')
      table.jsonb('title').notNullable()
      table.jsonb('subtitle').nullable()
      table.jsonb('cta_label').nullable()
      table.string('link_url').nullable()
      table.string('image_path').nullable()
      table.string('mobile_image_path').nullable()
      table.integer('sort_order').notNullable().defaultTo(0)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('starts_at').nullable()
      table.timestamp('ends_at').nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    // Trang nội dung tĩnh: chính sách, giới thiệu, doanh nghiệp...
    this.schema.createTable('pages', (table) => {
      table.increments('id').notNullable()
      // policy | page
      table.string('type', 20).notNullable().defaultTo('page')
      table.jsonb('slug').notNullable()
      table.jsonb('title').notNullable()
      // Markdown
      table.jsonb('content').notNullable()
      table.jsonb('meta_description').nullable()
      table.boolean('show_in_footer').notNullable().defaultTo(false)
      table.integer('sort_order').notNullable().defaultTo(0)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
    this.schema.raw(`CREATE UNIQUE INDEX pages_slug_vi_unique ON pages ((slug->>'vi'))`)
    this.schema.raw(`CREATE UNIQUE INDEX pages_slug_en_unique ON pages ((slug->>'en'))`)

    this.schema.createTable('posts', (table) => {
      table.increments('id').notNullable()
      table.jsonb('slug').notNullable()
      table.jsonb('title').notNullable()
      table.jsonb('excerpt').nullable()
      table.jsonb('content').notNullable()
      table.string('cover_path').nullable()
      table.integer('author_id').nullable().references('id').inTable('users').onDelete('SET NULL')
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('published_at').nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
    this.schema.raw(`CREATE UNIQUE INDEX posts_slug_vi_unique ON posts ((slug->>'vi'))`)
    this.schema.raw(`CREATE UNIQUE INDEX posts_slug_en_unique ON posts ((slug->>'en'))`)

    this.schema.createTable('faqs', (table) => {
      table.increments('id').notNullable()
      // general | usage | shipping | payment
      table.string('group', 30).notNullable().defaultTo('general')
      table.jsonb('question').notNullable()
      table.jsonb('answer').notNullable()
      table.boolean('show_on_home').notNullable().defaultTo(false)
      table.integer('sort_order').notNullable().defaultTo(0)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    // Kết quả kiểm định, chứng nhận cho trang "Kiểm chứng"
    this.schema.createTable('certificates', (table) => {
      table.increments('id').notNullable()
      table.jsonb('title').notNullable()
      table.jsonb('description').nullable()
      table.string('issuer').nullable()
      table.date('issued_on').nullable()
      table.string('image_path').nullable()
      table.string('file_path').nullable()
      table.integer('sort_order').notNullable().defaultTo(0)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    // Điểm bán cho trang "Mua ở đâu"
    this.schema.createTable('retailers', (table) => {
      table.increments('id').notNullable()
      // store | garage | online
      table.string('type', 20).notNullable()
      table.string('name').notNullable()
      table.string('address').nullable()
      table.integer('province_code').nullable()
      table.string('phone', 20).nullable()
      table.string('url').nullable()
      table.string('map_url', 1000).nullable()
      table.integer('sort_order').notNullable().defaultTo(0)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    // Đăng ký đại lý và yêu cầu tư vấn giải pháp doanh nghiệp
    this.schema.createTable('leads', (table) => {
      table.increments('id').notNullable()
      // dealer | business
      table.string('type', 20).notNullable()
      table.string('name').notNullable()
      table.string('company').nullable()
      table.string('phone', 20).notNullable()
      table.string('email', 254).nullable()
      table.integer('province_code').nullable()
      table.text('message').nullable()
      // new | contacted | closed
      table.string('status', 20).notNullable().defaultTo('new')
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('newsletter_subscribers', (table) => {
      table.increments('id').notNullable()
      table.string('email', 254).notNullable().unique()
      table.string('locale', 5).notNullable().defaultTo('vi')
      table.timestamp('unsubscribed_at').nullable()
      table.timestamp('created_at').notNullable()
    })

    this.schema.createTable('audit_logs', (table) => {
      table.increments('id').notNullable()
      table.integer('user_id').nullable().references('id').inTable('users').onDelete('SET NULL')
      table.string('action', 50).notNullable()
      table.string('entity_type', 50).nullable()
      table.integer('entity_id').nullable()
      table.jsonb('data').nullable()
      table.string('ip_address', 45).nullable()
      table.index(['entity_type', 'entity_id'])
      table.timestamp('created_at').notNullable()
    })
  }

  async down() {
    for (const name of [
      'audit_logs',
      'newsletter_subscribers',
      'leads',
      'retailers',
      'certificates',
      'faqs',
      'posts',
      'pages',
      'banners',
      'settings',
    ]) {
      this.schema.dropTable(name)
    }
  }
}
