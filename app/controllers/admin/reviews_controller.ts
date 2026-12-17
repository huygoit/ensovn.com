import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import Review from '#models/review'
import { reviewModerationValidator } from '#validators/admin'
import { flashOk, log, paginate, vi } from '#controllers/admin/helpers'

export default class AdminReviewsController {
  async index(ctx: HttpContext) {
    const status = ctx.request.input('status', 'pending')
    const query = Review.query().preload('product').orderBy('created_at', 'desc')
    if (status) query.where('status', status)
    const { data, meta } = await paginate(query, ctx)
    return ctx.inertia.render('admin/reviews/index', {
      reviews: data.map((r) => ({
        id: r.id,
        authorName: r.authorName,
        rating: r.rating,
        content: r.content,
        status: r.status,
        isVerified: r.isVerifiedPurchase,
        product: vi(r.product.name),
        productId: r.productId,
        createdAt: r.createdAt.toISO()!,
      })),
      meta,
      filters: { status },
    })
  }

  async update(ctx: HttpContext) {
    const review = await Review.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(reviewModerationValidator)
    review.merge({ status: data.status, adminReply: data.adminReply ?? null })
    await review.save()
    await this.recompute(review.productId)
    await log(ctx, 'review.moderate', { type: 'review', id: review.id }, { status: data.status })
    flashOk(ctx, 'Đã duyệt đánh giá')
    return ctx.response.redirect().back()
  }

  async destroy(ctx: HttpContext) {
    const review = await Review.findOrFail(ctx.params.id)
    const productId = review.productId
    await review.delete()
    await this.recompute(productId)
    flashOk(ctx, 'Đã xoá đánh giá')
    return ctx.response.redirect().back()
  }

  /**
   * Tính lại điểm trung bình từ các đánh giá đã duyệt
   */
  private async recompute(productId: number) {
    const row = await db.from('reviews').where('product_id', productId).where('status', 'approved').select(db.raw('coalesce(avg(rating),0) as avg'), db.raw('count(*) as total')).first()
    await db.from('products').where('id', productId).update({ rating_avg: Number(row.avg).toFixed(2), rating_count: Number(row.total) })
  }
}
