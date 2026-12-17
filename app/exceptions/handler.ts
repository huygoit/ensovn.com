import app from '@adonisjs/core/services/app'
import { type HttpContext, ExceptionHandler } from '@adonisjs/core/http'
import type { StatusPageRange, StatusPageRenderer } from '@adonisjs/core/types/http'
import { errors } from '@adonisjs/limiter'
import BusinessError from '#exceptions/business_error'

export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * In debug mode, the exception handler will display verbose errors
   * with pretty printed stack traces.
   */
  protected debug = !app.inProduction

  /**
   * Status pages are used to display a custom HTML pages for certain error
   * codes. You might want to enable them in production only, but feel
   * free to enable them in development as well.
   */
  protected renderStatusPages = true

  /**
   * Status pages is a collection of error code range and a callback
   * to return the HTML contents to send as a response.
   */
  // Khi phát triển vẫn hiện chi tiết lỗi 500 để dễ gỡ lỗi
  protected statusPages: Record<StatusPageRange, StatusPageRenderer> = {
    '404': (_, { inertia }) => inertia.render('errors/not_found', {}),
    ...(app.inProduction ? { '500..599': (_: unknown, { inertia }: HttpContext) => inertia.render('errors/server_error', {}) } : {}),
  }

  /**
   * The method is used for handling errors and returning
   * response to the client
   */
  async handle(error: unknown, ctx: HttpContext) {
    // Lỗi nghiệp vụ: hiển thị thông báo đã dịch rồi quay lại trang trước
    if (error instanceof BusinessError) {
      const message = ctx.i18n.t(`messages.${error.key}`, error.data)
      if (ctx.request.accepts(['html', 'json']) === 'json' && !ctx.request.header('x-inertia')) {
        return ctx.response.status(422).send({ error: message })
      }
      ctx.session.flash('error', message)
      return ctx.response.redirect().back()
    }
    if (error instanceof errors.E_TOO_MANY_REQUESTS && ctx.request.header('x-inertia')) {
      ctx.session.flash('error', ctx.i18n.t('messages.common.tooManyRequests'))
      return ctx.response.redirect().back()
    }
    return super.handle(error, ctx)
  }

  /**
   * The method is used to report error to the logging service or
   * the a third party error monitoring service.
   *
   * @note You should not attempt to send a response from this method.
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
}
