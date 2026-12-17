import { BaseSchema } from '@adonisjs/lucid/schema'

/**
 * Các cột kiểu jsonb dạng {"vi": "...", "en": "..."} là nội dung song ngữ
 */
export default class extends BaseSchema {
  async up() {
    // Danh mục theo không gian sử dụng: tủ lạnh, bếp, tủ quần áo, giày, tủ giày, xe hơi
    this.schema.createTable('categories', (table) => {
      table.increments('id').notNullable()
      table.jsonb('name').notNullable()
      table.jsonb('slug').notNullable()
      table.jsonb('description').nullable()
      table.string('image_path').nullable()
      // Tên icon lucide hiển thị khi chưa có ảnh: refrigerator | cooking-pot | shirt | footprints | archive | car | package
      table.string('icon', 30).notNullable().defaultTo('package')
      table.integer('sort_order').notNullable().defaultTo(0)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('products', (table) => {
      table.increments('id').notNullable()
      table.integer('category_id').nullable().references('id').inTable('categories').onDelete('SET NULL')
      // single (sản phẩm lẻ) | bundle (combo gồm nhiều biến thể của sản phẩm lẻ)
      table.string('type', 20).notNullable().defaultTo('single')
      table.jsonb('name').notNullable()
      table.jsonb('slug').notNullable()
      table.jsonb('short_description').nullable()
      // Nội dung Markdown
      table.jsonb('description').nullable()
      table.jsonb('usage_guide').nullable()
      // Mảng thông số [{label: {vi, en}, value: {vi, en}}]
      table.jsonb('specs').nullable()
      table.jsonb('meta_title').nullable()
      table.jsonb('meta_description').nullable()
      // Chu kỳ chăm sóc để sinh lịch nhắc sấy khô và thay hạt
      table.integer('dry_interval_days').nullable()
      table.integer('lifetime_days').nullable()
      table.boolean('is_featured').notNullable().defaultTo(false)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.integer('sort_order').notNullable().defaultTo(0)
      // Số liệu tổng hợp, cập nhật khi có đơn giao thành công hoặc đánh giá được duyệt
      table.integer('sold_count').notNullable().defaultTo(0)
      table.decimal('rating_avg', 3, 2).notNullable().defaultTo(0)
      table.integer('rating_count').notNullable().defaultTo(0)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
    this.schema.raw(`CREATE UNIQUE INDEX products_slug_vi_unique ON products ((slug->>'vi'))`)
    this.schema.raw(`CREATE UNIQUE INDEX products_slug_en_unique ON products ((slug->>'en'))`)
    this.schema.raw(`CREATE UNIQUE INDEX categories_slug_vi_unique ON categories ((slug->>'vi'))`)
    this.schema.raw(`CREATE UNIQUE INDEX categories_slug_en_unique ON categories ((slug->>'en'))`)

    // Biến thể theo quy cách đóng gói, mỗi biến thể có SKU, giá, tồn kho riêng
    this.schema.createTable('product_variants', (table) => {
      table.increments('id').notNullable()
      table.integer('product_id').notNullable().references('id').inTable('products').onDelete('CASCADE')
      table.string('sku', 50).notNullable().unique()
      table.jsonb('label').notNullable()
      // Giá VND, không có phần thập phân
      table.integer('price').notNullable()
      table.integer('compare_at_price').nullable()
      // Combo không dùng cột này, tồn kho tính theo thành phần
      table.integer('stock').notNullable().defaultTo(0)
      table.integer('low_stock_threshold').notNullable().defaultTo(10)
      table.integer('weight_grams').notNullable().defaultTo(0)
      table.boolean('is_default').notNullable().defaultTo(false)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.integer('sort_order').notNullable().defaultTo(0)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('product_images', (table) => {
      table.increments('id').notNullable()
      table.integer('product_id').notNullable().references('id').inTable('products').onDelete('CASCADE')
      // Đường dẫn gốc không đuôi, ảnh thật lưu thành <path>-{400,800,1200}.webp
      table.string('path').notNullable()
      table.integer('sort_order').notNullable().defaultTo(0)
      table.timestamp('created_at').notNullable()
    })

    this.schema.createTable('bundle_items', (table) => {
      table.increments('id').notNullable()
      table.integer('bundle_id').notNullable().references('id').inTable('products').onDelete('CASCADE')
      table.integer('variant_id').notNullable().references('id').inTable('product_variants').onDelete('RESTRICT')
      table.integer('quantity').notNullable().defaultTo(1)
      table.unique(['bundle_id', 'variant_id'])
    })

    // Giữ slug cũ để chuyển hướng 301, tránh mất thứ hạng tìm kiếm
    this.schema.createTable('slug_redirects', (table) => {
      table.increments('id').notNullable()
      // product | category | post | page
      table.string('entity_type', 20).notNullable()
      table.integer('entity_id').notNullable()
      table.string('locale', 5).notNullable()
      table.string('old_slug').notNullable()
      table.unique(['entity_type', 'locale', 'old_slug'])
      table.timestamp('created_at').notNullable()
    })

    this.schema.createTable('reviews', (table) => {
      table.increments('id').notNullable()
      table.integer('product_id').notNullable().references('id').inTable('products').onDelete('CASCADE')
      table.integer('user_id').nullable().references('id').inTable('users').onDelete('SET NULL')
      table.integer('order_id').nullable()
      table.string('author_name').notNullable()
      table.smallint('rating').notNullable()
      table.text('content').nullable()
      // Mảng đường dẫn ảnh
      table.jsonb('images').nullable()
      // pending | approved | rejected
      table.string('status', 20).notNullable().defaultTo('pending')
      table.boolean('is_verified_purchase').notNullable().defaultTo(false)
      table.text('admin_reply').nullable()
      table.index(['product_id', 'status'])
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('product_questions', (table) => {
      table.increments('id').notNullable()
      table.integer('product_id').notNullable().references('id').inTable('products').onDelete('CASCADE')
      table.integer('user_id').nullable().references('id').inTable('users').onDelete('SET NULL')
      table.string('author_name').notNullable()
      table.string('email', 254).nullable()
      table.text('question').notNullable()
      table.text('answer').nullable()
      table.timestamp('answered_at').nullable()
      // pending | published | hidden
      table.string('status', 20).notNullable().defaultTo('pending')
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('wishlists', (table) => {
      table.increments('id').notNullable()
      table.integer('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE')
      table.integer('product_id').notNullable().references('id').inTable('products').onDelete('CASCADE')
      table.unique(['user_id', 'product_id'])
      table.timestamp('created_at').notNullable()
    })

    // Đăng ký nhận thông báo khi có hàng trở lại
    this.schema.createTable('stock_notifications', (table) => {
      table.increments('id').notNullable()
      table.integer('variant_id').notNullable().references('id').inTable('product_variants').onDelete('CASCADE')
      table.string('email', 254).notNullable()
      table.string('locale', 5).notNullable().defaultTo('vi')
      table.timestamp('notified_at').nullable()
      table.unique(['variant_id', 'email'])
      table.timestamp('created_at').notNullable()
    })

    this.schema.createTable('inventory_logs', (table) => {
      table.increments('id').notNullable()
      table.integer('variant_id').notNullable().references('id').inTable('product_variants').onDelete('CASCADE')
      // Số dương là nhập, số âm là xuất
      table.integer('change').notNullable()
      table.integer('stock_after').notNullable()
      // order | cancel | return | adjust
      table.string('reason', 20).notNullable()
      table.integer('order_id').nullable()
      table.integer('user_id').nullable()
      table.string('note').nullable()
      table.timestamp('created_at').notNullable()
    })
  }

  async down() {
    for (const name of [
      'inventory_logs',
      'stock_notifications',
      'wishlists',
      'product_questions',
      'reviews',
      'slug_redirects',
      'bundle_items',
      'product_images',
      'product_variants',
      'products',
      'categories',
    ]) {
      this.schema.dropTable(name)
    }
  }
}
