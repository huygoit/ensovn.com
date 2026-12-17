import vine from '@vinejs/vine'

const phone = () => vine.string().trim().regex(/^(0|\+84)(3|5|7|8|9)\d{8}$/)

export const cartItemValidator = vine.create({
  variantId: vine.number().positive(),
  quantity: vine.number().range([1, 99]),
  buyNow: vine.boolean().optional(),
})

export const cartQuantityValidator = vine.create({
  quantity: vine.number().range([0, 99]),
})

export const couponValidator = vine.create({
  code: vine.string().trim().toUpperCase().maxLength(50),
})

export const checkoutValidator = vine.create({
  customerName: vine.string().trim().minLength(2).maxLength(100),
  phone: phone(),
  email: vine.string().trim().email().normalizeEmail({ gmail_remove_dots: false }).maxLength(150),
  provinceCode: vine.number().positive(),
  wardCode: vine.number().positive(),
  addressLine: vine.string().trim().minLength(3).maxLength(255),
  note: vine.string().trim().maxLength(500).optional(),
  paymentMethod: vine.enum(['cod', 'vnpay']),
  vatRequested: vine.boolean().optional(),
  vatCompanyName: vine.string().trim().maxLength(255).optional().requiredWhen('vatRequested', '=', true),
  vatTaxCode: vine.string().trim().regex(/^\d{10}(-\d{3})?$/).optional().requiredWhen('vatRequested', '=', true),
  vatAddress: vine.string().trim().maxLength(255).optional().requiredWhen('vatRequested', '=', true),
  vatEmail: vine.string().trim().email().optional(),
  consent: vine.accepted(),
  marketingOptIn: vine.boolean().optional(),
  saveAddress: vine.boolean().optional(),
})

export const trackOrderValidator = vine.create({
  code: vine.string().trim().toUpperCase().maxLength(20),
  phone: phone(),
})

export const reviewValidator = vine.create({
  rating: vine.number().range([1, 5]),
  content: vine.string().trim().minLength(10).maxLength(2000),
  images: vine.array(vine.file({ size: '8mb', extnames: ['jpg', 'jpeg', 'png', 'webp', 'avif'] })).maxLength(4).optional(),
})

export const questionValidator = vine.create({
  authorName: vine.string().trim().minLength(2).maxLength(100),
  email: vine.string().trim().email().optional(),
  question: vine.string().trim().minLength(5).maxLength(1000),
  turnstileToken: vine.string().optional(),
})

export const emailOnlyValidator = vine.create({
  email: vine.string().trim().email().normalizeEmail({ gmail_remove_dots: false }).maxLength(150),
  variantId: vine.number().positive().optional(),
})

export const leadValidator = vine.create({
  type: vine.enum(['dealer', 'business']),
  name: vine.string().trim().minLength(2).maxLength(100),
  phone: phone(),
  email: vine.string().trim().email().optional(),
  company: vine.string().trim().maxLength(255).optional(),
  provinceCode: vine.number().positive().optional(),
  message: vine.string().trim().maxLength(2000).optional(),
  turnstileToken: vine.string().optional(),
})

export const returnRequestValidator = vine.create({
  reason: vine.enum(['defective', 'damaged', 'wrong_item', 'other']),
  description: vine.string().trim().minLength(10).maxLength(2000),
  images: vine.array(vine.file({ size: '8mb', extnames: ['jpg', 'jpeg', 'png', 'webp'] })).maxLength(4).optional(),
})

export const addressValidator = vine.create({
  fullName: vine.string().trim().minLength(2).maxLength(100),
  phone: phone(),
  provinceCode: vine.number().positive(),
  wardCode: vine.number().positive(),
  addressLine: vine.string().trim().minLength(3).maxLength(255),
  isDefault: vine.boolean().optional(),
})
