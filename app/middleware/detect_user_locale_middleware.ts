import { I18n } from '@adonisjs/i18n'
import i18nManager from '@adonisjs/i18n/services/main'
import type { NextFn } from '@adonisjs/core/types/http'
import { type HttpContext, RequestValidator } from '@adonisjs/core/http'

/**
 * Xác định ngôn ngữ cho mỗi request và gắn đối tượng i18n vào HttpContext
 */
export default class DetectUserLocaleMiddleware {
  /**
   * Dùng i18n cho thông báo lỗi của "request.validateUsing"
   */
  static {
    RequestValidator.messagesProvider = (ctx) => {
      return ctx.i18n.createMessagesProvider()
    }
  }

  /**
   * Ưu tiên tham số ":locale" trên URL (/vi, /en),
   * không có thì đoán theo header "Accept-Language"
   */
  protected getRequestLocale(ctx: HttpContext) {
    const urlLocale = ctx.params?.locale
    if (urlLocale && i18nManager.supportedLocales().includes(urlLocale)) {
      return urlLocale
    }
    return i18nManager.getSupportedLocaleFor(ctx.request.languages())
  }

  async handle(ctx: HttpContext, next: NextFn) {
    ctx.i18n = i18nManager.locale(this.getRequestLocale(ctx) || i18nManager.defaultLocale)
    ctx.containerResolver.bindValue(I18n, ctx.i18n)

    if ('view' in ctx) {
      ctx.view.share({ i18n: ctx.i18n })
    }

    return next()
  }
}

declare module '@adonisjs/core/http' {
  export interface HttpContext {
    i18n: I18n
  }
}
