import { test } from '@japa/runner'
import { DateTime } from 'luxon'
import testUtils from '@adonisjs/core/services/test_utils'
import Cart from '#models/cart'
import CartItem from '#models/cart_item'
import Coupon from '#models/coupon'
import CareReminder from '#models/care_reminder'
import Product from '#models/product'
import ProductVariant from '#models/product_variant'
import BusinessError from '#exceptions/business_error'
import CouponService from '#services/coupon_service'
import JobService from '#services/job_service'
import LocationService from '#services/location_service'
import OrderService from '#services/order_service'

test.group('Đơn hàng', (group) => {
  group.each.setup(() => testUtils.db().wrapInGlobalTransaction())

  test('đặt hàng trừ kho và huỷ đơn thì hoàn kho', async ({ assert }) => {
    const variant = await makeVariant()
    const before = variant.stock
    const order = await place(variant, 'cod', '0901000001')

    await variant.refresh()
    assert.equal(variant.stock, before - 1)
    assert.equal(order.status, 'pending')
    assert.isAbove(order.total, order.subtotal)

    await OrderService.changeStatus(order, 'cancelled', { type: 'system' }, 'Khách đổi ý')
    await variant.refresh()
    assert.equal(variant.stock, before)
    assert.equal(order.status, 'cancelled')
  })

  test('không nhảy cóc trạng thái đơn', async ({ assert }) => {
    const variant = await makeVariant()
    const order = await place(variant, 'cod', '0901000002')
    try {
      await OrderService.changeStatus(order, 'delivered', { type: 'staff', id: 1 })
      assert.fail('Phải từ chối')
    } catch (error) {
      assert.instanceOf(error, BusinessError)
    }
  })

  test('giao hàng tạo lịch nhắc làm khô', async ({ assert }) => {
    const variant = await makeVariant()
    const order = await place(variant, 'cod', '0901000003')
    await OrderService.changeStatus(order, 'confirmed', { type: 'staff', id: 1 })
    await OrderService.changeStatus(order, 'shipping', { type: 'staff', id: 1 })
    await OrderService.changeStatus(order, 'delivered', { type: 'staff', id: 1 })

    const reminders = await CareReminder.query().where('orderId', order.id)
    assert.isAtLeast(reminders.length, 1)
    assert.isTrue(reminders.some((r) => r.type === 'dry'))
  })

  test('mã giảm giá phần trăm tính đúng và từ chối đơn chưa đủ mức', async ({ assert }) => {
    const coupon = await Coupon.create({
      code: 'GIAM10',
      type: 'percent',
      value: 10,
      maxDiscount: 50000,
      minOrderAmount: 50000,
      isActive: true,
      isPublic: false,
      usedCount: 0,
    })
    const small = await CouponService.apply('giam10', { subtotal: 10000 })
    assert.isFalse(small.ok)

    const applied = await CouponService.apply(coupon.code, { subtotal: 99000 })
    assert.isTrue(applied.ok)
    if (applied.ok) assert.equal(applied.discount, 9900)
  })

  test('đơn VNPay quá hạn được huỷ và hoàn kho', async ({ assert }) => {
    const variant = await makeVariant()
    const before = variant.stock
    const order = await place(variant, 'vnpay', '0901000004')
    order.paymentExpiresAt = DateTime.now().minus({ minutes: 5 })
    await order.save()

    const report = await JobService.run()
    assert.isAtLeast(report.cancelledPayments, 1)

    await order.refresh()
    await variant.refresh()
    assert.equal(order.status, 'cancelled')
    assert.equal(variant.stock, before)
  })
})

async function makeVariant() {
  const product = await Product.create({
    type: 'single',
    name: { vi: 'Hạt kiểm thử', en: 'Test beads' },
    slug: { vi: 'hat-kiem-thu', en: 'test-beads' },
    isActive: true,
    isFeatured: false,
    dryIntervalDays: 30,
    lifetimeDays: 365,
    ratingAvg: '0',
    ratingCount: 0,
    soldCount: 0,
    sortOrder: 0,
  })
  return ProductVariant.create({
    productId: product.id,
    sku: `TEST-${product.id}`,
    label: { vi: '1 túi', en: '1 pouch' },
    price: 99000,
    stock: 10,
    lowStockThreshold: 0,
    weightGrams: 200,
    isActive: true,
    isDefault: true,
    sortOrder: 0,
  })
}

async function place(variant: ProductVariant, paymentMethod: 'cod' | 'vnpay', phone: string) {
  const ward = LocationService.wards(1)[0]
  const cart = await Cart.create({ locale: 'vi', email: 'kiemthu@example.com' })
  await CartItem.create({ cartId: cart.id, variantId: variant.id, quantity: 1 })
  return OrderService.place(cart, {
    customerName: 'Khách Kiểm thử',
    email: 'kiemthu@example.com',
    phone,
    provinceCode: 1,
    wardCode: ward.code,
    addressLine: '1 Test',
    paymentMethod,
    locale: 'vi',
  })
}
