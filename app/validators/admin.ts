import vine from '@vinejs/vine'
import type { SchemaTypes } from '@vinejs/vine/types'
import { LOCALES } from '#services/i18n_helpers'

/**
 * vine.object giữ được kiểu trường, khác với vine.create nhận object phẳng
 */
const compile = <T extends Record<string, SchemaTypes>>(shape: T) => vine.compile(vine.object(shape))

const text = () => vine.string().trim().maxLength(5000)
const short = () => vine.string().trim().maxLength(255)
const optionalText = () => text().nullable().optional()
const optionalShort = () => short().nullable().optional()
const money = () => vine.number().min(0).max(1_000_000_000)
const flag = () => vine.boolean().optional()
/**
 * Nội dung song ngữ: mỗi ngôn ngữ một cặp trường name_vi, name_en
 */
type LangFields<N extends string> = { [K in `${N}_vi`]: ReturnType<typeof short> } & { [K in `${N}_en`]: ReturnType<typeof optionalShort> }

function translatable<N extends string>(name: N, required = false): LangFields<N> {
  return Object.fromEntries(LOCALES.map((l) => [`${name}_${l}`, required && l === 'vi' ? short() : optionalShort()])) as LangFields<N>
}

type LongFields<N extends string> = { [K in `${N}_vi` | `${N}_en`]: ReturnType<typeof optionalText> }

function translatableLong<N extends string>(name: N): LongFields<N> {
  return Object.fromEntries(LOCALES.map((l) => [`${name}_${l}`, optionalText()])) as LongFields<N>
}

export const productValidator = compile({
  ...translatable('name', true),
  ...translatable('slug'),
  // Mô tả ngắn cũng nhập Markdown nên nới giới hạn hơn một dòng chữ thường
  shortDescription_vi: vine.string().trim().maxLength(1000).nullable().optional(),
  shortDescription_en: vine.string().trim().maxLength(1000).nullable().optional(),
  ...translatableLong('description'),
  ...translatableLong('usageGuide'),
  ...translatable('metaTitle'),
  ...translatable('metaDescription'),
  categoryId: vine.number().nullable().optional(),
  type: vine.enum(['single', 'bundle']),
  isActive: flag(),
  isFeatured: flag(),
  dryIntervalDays: vine.number().min(0).max(3650).nullable().optional(),
  lifetimeDays: vine.number().min(0).max(3650).nullable().optional(),
  sortOrder: vine.number().min(0).max(9999).optional(),
  specs: vine
    .array(
      vine.object({
        label_vi: short(),
        label_en: optionalShort(),
        value_vi: short(),
        value_en: optionalShort(),
      })
    )
    .optional(),
  variants: vine
    .array(
      vine.object({
        id: vine.number().optional(),
        sku: short(),
        label_vi: short(),
        label_en: optionalShort(),
        price: money(),
        compareAtPrice: money().nullable().optional(),
        weightGrams: vine.number().min(0).max(100000).optional(),
        lowStockThreshold: vine.number().min(0).max(100000).optional(),
        isActive: flag(),
        isDefault: flag(),
      })
    )
    .minLength(1),
  bundleItems: vine
    .array(
      vine.object({
        variantId: vine.number(),
        quantity: vine.number().min(1).max(100),
      })
    )
    .optional(),
})

export const categoryValidator = compile({
  ...translatable('name', true),
  ...translatable('slug'),
  ...translatableLong('description'),
  icon: short(),
  isActive: flag(),
  sortOrder: vine.number().min(0).max(9999).optional(),
})

export const stockAdjustValidator = compile({
  variantId: vine.number(),
  change: vine.number().min(-100000).max(100000).withoutDecimals(),
  note: optionalShort(),
})

export const orderStatusValidator = compile({
  status: vine.enum(['pending', 'confirmed', 'shipping', 'delivered', 'cancelled', 'failed_delivery', 'returned']),
  note: optionalText(),
  shippingCarrier: optionalShort(),
  trackingCode: optionalShort(),
})

export const bulkStatusValidator = compile({
  codes: vine.array(vine.string()).minLength(1).maxLength(100),
  status: vine.enum(['confirmed', 'shipping', 'delivered', 'cancelled']),
  note: optionalText(),
})

export const adminNoteValidator = compile({
  adminNote: optionalText(),
})

export const customerValidator = compile({
  isBlocked: flag(),
  role: vine.enum(['customer']).optional(),
})

export const staffValidator = compile({
  fullName: short(),
  email: vine.string().trim().email().maxLength(254),
  password: vine.string().minLength(8).maxLength(72).nullable().optional(),
  role: vine.enum(['staff', 'admin']),
  isBlocked: flag(),
})

export const couponValidator = compile({
  code: vine.string().trim().regex(/^[A-Z0-9_-]{3,40}$/),
  ...translatable('description'),
  type: vine.enum(['percent', 'fixed', 'free_shipping']),
  value: money(),
  maxDiscount: money().nullable().optional(),
  minOrderAmount: money().optional(),
  usageLimit: vine.number().min(1).max(1_000_000).nullable().optional(),
  usagePerCustomer: vine.number().min(1).max(100).nullable().optional(),
  startsAt: vine.string().nullable().optional(),
  endsAt: vine.string().nullable().optional(),
  isActive: flag(),
  isPublic: flag(),
})

export const flashSaleValidator = compile({
  ...translatable('name', true),
  startsAt: vine.string(),
  endsAt: vine.string(),
  isActive: flag(),
  items: vine
    .array(
      vine.object({
        variantId: vine.number(),
        salePrice: money(),
        quantityLimit: vine.number().min(1).max(1_000_000),
        perOrderLimit: vine.number().min(1).max(100),
      })
    )
    .minLength(1),
})

export const bannerValidator = compile({
  ...translatable('title', true),
  ...translatable('subtitle'),
  ...translatable('ctaLabel'),
  linkUrl: optionalShort(),
  position: vine.enum(['hero']),
  sortOrder: vine.number().min(0).max(9999).optional(),
  startsAt: vine.string().nullable().optional(),
  endsAt: vine.string().nullable().optional(),
  isActive: flag(),
})

export const reviewModerationValidator = compile({
  status: vine.enum(['approved', 'rejected', 'hidden']),
  adminReply: optionalText(),
})

export const questionAnswerValidator = compile({
  answer: text(),
  status: vine.enum(['answered', 'hidden']),
})

export const pageValidator = compile({
  ...translatable('title', true),
  ...translatable('slug'),
  ...translatableLong('content'),
  ...translatable('metaDescription'),
  type: vine.enum(['page', 'policy']),
  showInFooter: flag(),
  isActive: flag(),
  sortOrder: vine.number().min(0).max(9999).optional(),
})

export const postValidator = compile({
  ...translatable('title', true),
  ...translatable('slug'),
  ...translatable('excerpt'),
  ...translatableLong('content'),
  publishedAt: vine.string().nullable().optional(),
  isActive: flag(),
})

export const faqValidator = compile({
  ...translatable('question', true),
  ...translatableLong('answer'),
  group: vine.enum(['general', 'usage', 'shipping', 'payment']),
  showOnHome: flag(),
  isActive: flag(),
  sortOrder: vine.number().min(0).max(9999).optional(),
})

export const certificateValidator = compile({
  ...translatable('title', true),
  ...translatableLong('description'),
  issuer: optionalShort(),
  issuedOn: vine.string().nullable().optional(),
  isActive: flag(),
  sortOrder: vine.number().min(0).max(9999).optional(),
})

export const retailerValidator = compile({
  name: short(),
  type: vine.enum(['online', 'store', 'garage']),
  address: optionalText(),
  phone: optionalShort(),
  url: optionalShort(),
  mapUrl: optionalShort(),
  provinceCode: vine.number().nullable().optional(),
  isActive: flag(),
  sortOrder: vine.number().min(0).max(9999).optional(),
})

export const leadStatusValidator = compile({
  status: vine.enum(['new', 'contacted', 'done', 'spam']),
})

export const returnStatusValidator = compile({
  status: vine.enum(['pending', 'approved', 'rejected', 'refunded']),
  adminNote: optionalText(),
  refundAmount: money().nullable().optional(),
  restock: flag(),
})

export const blockedPhoneValidator = compile({
  phone: vine.string().trim().regex(/^(0|\+84)(3|5|7|8|9)\d{8}$/),
  reason: optionalShort(),
})

export const settingsValidator = compile({
  store: vine.object({
    companyName: short(),
    taxCode: optionalShort(),
    businessLicense: optionalShort(),
    address: text(),
    phone: short(),
    email: vine.string().trim().email(),
    workingHours: short(),
    moitUrl: optionalShort(),
  }),
  shipping: vine.object({
    defaultFee: money(),
    freeShippingThreshold: money(),
    estimatedDays: short(),
    provinceFees: vine.record(money()).optional(),
  }),
  checkout: vine.object({
    codFailedDeliveryLimit: vine.number().min(0).max(100),
    codMaxAmount: money(),
    paymentTimeoutMinutes: vine.number().min(5).max(1440),
    returnWindowDays: vine.number().min(0).max(365),
  }),
  social: vine.object({
    facebook: optionalShort(),
    zalo: optionalShort(),
    messenger: optionalShort(),
    tiktok: optionalShort(),
    shopee: optionalShort(),
    tiktokShop: optionalShort(),
  }),
  analytics: vine.object({
    ga4Id: optionalShort(),
    metaPixelId: optionalShort(),
  }),
  notifications: vine.object({
    orderEmail: vine.string().trim().email(),
    telegramBotToken: optionalShort(),
    telegramChatId: optionalShort(),
  }),
})

export const twoFactorValidator = compile({
  code: vine.string().trim().regex(/^\d{6}$/),
})

