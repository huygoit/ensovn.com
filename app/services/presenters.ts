import type Review from '#models/review'
import type Post from '#models/post'
import type Faq from '#models/faq'
import type Coupon from '#models/coupon'
import type Banner from '#models/banner'
import { imageUrl } from '#services/catalog_service'
import { tr } from '#services/i18n_helpers'

/**
 * Chuyển model thành dữ liệu gọn gửi xuống giao diện theo ngôn ngữ
 */
export function presentReview(review: Review) {
  return {
    id: review.id,
    authorName: review.authorName,
    rating: review.rating,
    content: review.content,
    images: (review.images ?? []).map((p) => ({ thumb: imageUrl(p, 400)!, full: imageUrl(p, 1200)! })),
    isVerifiedPurchase: review.isVerifiedPurchase,
    adminReply: review.adminReply,
    createdAt: review.createdAt.toISO()!,
  }
}

export function presentPost(post: Post, locale: string) {
  return {
    id: post.id,
    slug: tr(post.slug, locale),
    title: tr(post.title, locale),
    excerpt: tr(post.excerpt, locale),
    cover: imageUrl(post.coverPath, 800),
    publishedAt: post.publishedAt?.toISO() ?? post.createdAt.toISO()!,
  }
}

export function presentFaq(faq: Faq, locale: string) {
  return { id: faq.id, group: faq.group, question: tr(faq.question, locale), answer: tr(faq.answer, locale) }
}

export function presentCoupon(coupon: Coupon, locale: string) {
  return {
    code: coupon.code,
    type: coupon.type,
    value: coupon.value,
    description: tr(coupon.description, locale),
    minOrderAmount: coupon.minOrderAmount,
    endsAt: coupon.endsAt?.toISO() ?? null,
  }
}

export function presentBanner(banner: Banner, locale: string) {
  return {
    id: banner.id,
    title: tr(banner.title, locale),
    subtitle: tr(banner.subtitle, locale),
    ctaLabel: tr(banner.ctaLabel, locale),
    linkUrl: banner.linkUrl,
    image: imageUrl(banner.imagePath, 1200),
    mobileImage: imageUrl(banner.mobileImagePath, 800),
  }
}
