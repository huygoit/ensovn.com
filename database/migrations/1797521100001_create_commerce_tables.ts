import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    // Giỏ hàng lưu trong database để gộp khi đăng nhập và gửi email nhắc giỏ hàng bị bỏ quên
    this.schema.createTable('carts', (table) => {
      table.uuid('id').primary()
      table.integer('user_id').nullable().references('id').inTable('users').onDelete('CASCADE')
      // Email nhập ở bước checkout, dùng để nhắc giỏ hàng bị bỏ quên
      table.string('email', 254).nullable()
      table.string('locale', 5).notNullable().defaultTo('vi')
      table.string('coupon_code', 50).nullable()
      table.timestamp('reminder_sent_at').nullable()
      table.timestamp('converted_at').nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('cart_items', (table) => {
      table.increments('id').notNullable()
      table.uuid('cart_id').notNullable().references('id').inTable('carts').onDelete('CASCADE')
      table.integer('variant_id').notNullable().references('id').inTable('product_variants').onDelete('CASCADE')
      table.integer('quantity').notNullable()
      table.unique(['cart_id', 'variant_id'])
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('coupons', (table) => {
      table.increments('id').notNullable()
      table.string('code', 50).notNullable().unique()
      // percent | fixed | free_shipping
      table.string('type', 20).notNullable()
      table.integer('value').notNullable().defaultTo(0)
      // Mức giảm tối đa cho loại phần trăm
      table.integer('max_discount').nullable()
      table.integer('min_order_amount').notNullable().defaultTo(0)
      table.integer('usage_limit').nullable()
      table.integer('usage_per_customer').nullable()
      table.integer('used_count').notNullable().defaultTo(0)
      table.jsonb('description').nullable()
      // Mã công khai được hiển thị ở trang chủ và giỏ hàng
      table.boolean('is_public').notNullable().defaultTo(false)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('starts_at').nullable()
      table.timestamp('ends_at').nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('flash_sales', (table) => {
      table.increments('id').notNullable()
      table.jsonb('name').notNullable()
      table.timestamp('starts_at').notNullable()
      table.timestamp('ends_at').notNullable()
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('flash_sale_items', (table) => {
      table.increments('id').notNullable()
      table.integer('flash_sale_id').notNullable().references('id').inTable('flash_sales').onDelete('CASCADE')
      table.integer('variant_id').notNullable().references('id').inTable('product_variants').onDelete('CASCADE')
      table.integer('sale_price').notNullable()
      // Tổng suất giảm giá và số đã bán, dùng cho thanh "đã bán x/y"
      table.integer('quantity_limit').notNullable()
      table.integer('sold_count').notNullable().defaultTo(0)
      table.integer('per_order_limit').notNullable().defaultTo(2)
      table.unique(['flash_sale_id', 'variant_id'])
    })

    this.schema.createTable('orders', (table) => {
      table.increments('id').notNullable()
      // Mã đơn ngẫu nhiên hiển thị cho khách, không dùng id tự tăng để tránh bị dò
      table.string('code', 20).notNullable().unique()
      table.integer('user_id').nullable().references('id').inTable('users').onDelete('SET NULL')
      table.string('locale', 5).notNullable().defaultTo('vi')
      // pending | confirmed | shipping | delivered | cancelled | failed_delivery | returned
      table.string('status', 20).notNullable().defaultTo('pending')
      // cod | vnpay
      table.string('payment_method', 20).notNullable()
      // unpaid | paid | failed | refunded
      table.string('payment_status', 20).notNullable().defaultTo('unpaid')
      // Hạn thanh toán online, quá hạn sẽ tự huỷ và hoàn kho
      table.timestamp('payment_expires_at').nullable()

      table.string('customer_name').notNullable()
      table.string('email', 254).notNullable()
      table.string('phone', 20).notNullable()
      // Địa chỉ theo mô hình hành chính 2 cấp, lưu cả mã và tên tại thời điểm đặt
      table.integer('province_code').notNullable()
      table.string('province_name').notNullable()
      table.integer('ward_code').notNullable()
      table.string('ward_name').notNullable()
      table.string('address_line').notNullable()
      table.string('note', 1000).nullable()

      // Thông tin xuất hoá đơn VAT
      table.boolean('vat_requested').notNullable().defaultTo(false)
      table.string('vat_company_name').nullable()
      table.string('vat_tax_code', 20).nullable()
      table.string('vat_address').nullable()
      table.string('vat_email', 254).nullable()

      table.integer('subtotal').notNullable()
      table.integer('shipping_fee').notNullable().defaultTo(0)
      table.integer('discount').notNullable().defaultTo(0)
      table.integer('total').notNullable()
      table.string('coupon_code', 50).nullable()

      table.string('shipping_carrier', 50).nullable()
      table.string('tracking_code', 100).nullable()
      table.text('admin_note').nullable()
      table.string('cancel_reason').nullable()

      // Nguồn đơn hàng để đo hiệu quả marketing
      table.string('utm_source', 100).nullable()
      table.string('utm_medium', 100).nullable()
      table.string('utm_campaign', 100).nullable()
      table.string('referrer', 500).nullable()
      table.string('ip_address', 45).nullable()
      // Thời điểm khách đồng ý xử lý dữ liệu cá nhân (Nghị định 13/2023)
      table.timestamp('consented_at').notNullable()

      table.timestamp('paid_at').nullable()
      table.timestamp('delivered_at').nullable()
      table.timestamp('cancelled_at').nullable()

      table.index(['email'])
      table.index(['phone'])
      table.index(['status'])
      table.index(['created_at'])
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    this.schema.createTable('order_items', (table) => {
      table.increments('id').notNullable()
      table.integer('order_id').notNullable().references('id').inTable('orders').onDelete('CASCADE')
      table.integer('product_id').nullable().references('id').inTable('products').onDelete('SET NULL')
      table.integer('variant_id').nullable().references('id').inTable('product_variants').onDelete('SET NULL')
      table.integer('flash_sale_item_id').nullable()
      // Số lượng được tính giá flash sale, dùng để hoàn suất khi huỷ đơn
      table.integer('flash_quantity').notNullable().defaultTo(0)
      // Lưu lại tên, quy cách và giá tại thời điểm đặt để đơn cũ không đổi khi sửa sản phẩm
      table.string('product_name').notNullable()
      table.string('variant_label').nullable()
      table.string('sku', 50).notNullable()
      table.string('image_path').nullable()
      table.integer('unit_price').notNullable()
      table.integer('quantity').notNullable()
      table.integer('line_total').notNullable()
    })

    this.schema.createTable('order_status_histories', (table) => {
      table.increments('id').notNullable()
      table.integer('order_id').notNullable().references('id').inTable('orders').onDelete('CASCADE')
      table.string('from_status', 20).nullable()
      table.string('to_status', 20).notNullable()
      table.string('note').nullable()
      // customer | staff | system
      table.string('actor_type', 20).notNullable()
      table.integer('actor_id').nullable()
      table.timestamp('created_at').notNullable()
    })

    this.schema.createTable('coupon_usages', (table) => {
      table.increments('id').notNullable()
      table.integer('coupon_id').notNullable().references('id').inTable('coupons').onDelete('CASCADE')
      table.integer('order_id').notNullable().references('id').inTable('orders').onDelete('CASCADE')
      table.string('email', 254).notNullable()
      table.string('phone', 20).notNullable()
      table.integer('discount').notNullable()
      table.timestamp('created_at').notNullable()
    })

    this.schema.createTable('payment_transactions', (table) => {
      table.increments('id').notNullable()
      table.integer('order_id').notNullable().references('id').inTable('orders').onDelete('CASCADE')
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

    this.schema.createTable('return_requests', (table) => {
      table.increments('id').notNullable()
      table.integer('order_id').notNullable().references('id').inTable('orders').onDelete('CASCADE')
      table.string('reason', 50).notNullable()
      table.text('description').nullable()
      table.jsonb('images').nullable()
      // pending | approved | rejected | refunded
      table.string('status', 20).notNullable().defaultTo('pending')
      table.integer('refund_amount').nullable()
      table.text('admin_note').nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })

    // Chặn COD với số điện thoại có lịch sử bom hàng
    this.schema.createTable('blocked_phones', (table) => {
      table.increments('id').notNullable()
      table.string('phone', 20).notNullable().unique()
      table.string('reason').nullable()
      table.integer('created_by').nullable()
      table.timestamp('created_at').notNullable()
    })

    this.schema.createTable('care_reminders', (table) => {
      table.increments('id').notNullable()
      table.integer('order_id').notNullable().references('id').inTable('orders').onDelete('CASCADE')
      table.integer('product_id').nullable().references('id').inTable('products').onDelete('SET NULL')
      // dry (nhắc sấy khô) | replace (nhắc thay hạt mới)
      table.string('type', 20).notNullable()
      table.string('email', 254).notNullable()
      table.string('locale', 5).notNullable().defaultTo('vi')
      table.timestamp('due_at').notNullable()
      table.timestamp('sent_at').nullable()
      table.timestamp('cancelled_at').nullable()
      table.index(['due_at', 'sent_at'])
      table.timestamp('created_at').notNullable()
    })
  }

  async down() {
    for (const name of [
      'care_reminders',
      'blocked_phones',
      'return_requests',
      'payment_transactions',
      'coupon_usages',
      'order_status_histories',
      'order_items',
      'orders',
      'flash_sale_items',
      'flash_sales',
      'coupons',
      'cart_items',
      'carts',
    ]) {
      this.schema.dropTable(name)
    }
  }
}
