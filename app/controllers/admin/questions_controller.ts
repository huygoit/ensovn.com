import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import ProductQuestion from '#models/product_question'
import MailService from '#services/mail_service'
import { questionAnswerValidator } from '#validators/admin'
import { flashOk, log, paginate, vi } from '#controllers/admin/helpers'

export default class AdminQuestionsController {
  async index(ctx: HttpContext) {
    const status = ctx.request.input('status', 'pending')
    const query = ProductQuestion.query().preload('product').orderBy('created_at', 'desc')
    if (status) query.where('status', status)
    const { data, meta } = await paginate(query, ctx)
    return ctx.inertia.render('admin/questions/index', {
      questions: data.map((q) => ({
        id: q.id,
        authorName: q.authorName,
        email: q.email,
        question: q.question,
        answer: q.answer,
        status: q.status,
        product: vi(q.product.name),
        createdAt: q.createdAt.toISO()!,
      })),
      meta,
      filters: { status },
    })
  }

  async update(ctx: HttpContext) {
    const question = await ProductQuestion.query().where('id', ctx.params.id).preload('product').firstOrFail()
    const data = await ctx.request.validateUsing(questionAnswerValidator)
    question.merge({ answer: data.answer, status: data.status, answeredAt: DateTime.now() })
    await question.save()
    if (data.status === 'answered' && question.email) {
      await MailService.questionAnswered(question)
    }
    await log(ctx, 'question.answer', { type: 'question', id: question.id })
    flashOk(ctx, 'Đã lưu câu trả lời')
    return ctx.response.redirect().back()
  }

  async destroy(ctx: HttpContext) {
    const question = await ProductQuestion.findOrFail(ctx.params.id)
    await question.delete()
    flashOk(ctx, 'Đã xoá câu hỏi')
    return ctx.response.redirect().back()
  }
}
