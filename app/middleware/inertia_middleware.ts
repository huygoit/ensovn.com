import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import BaseInertiaMiddleware from '@adonisjs/inertia/inertia_middleware'
import i18nManager from '@adonisjs/i18n/services/main'
import env from '#start/env'
import CartService from '#services/cart_service'
import SettingsService from '#services/settings_service'
import NavigationService from '#services/navigation_service'
import TurnstileService from '#services/turnstile_service'

export default class InertiaMiddleware extends BaseInertiaMiddleware {
  async share(ctx: HttpContext) {
    /**
     * Trang lỗi có thể được render trước khi session, auth, i18n chạy,
     * nên không được giả định HttpContext đã đầy đủ
     */
    const { auth, i18n } = ctx as Partial<HttpContext>
    const locale = i18n?.locale ?? i18nManager.defaultLocale
    const user = auth?.user
    const isAdmin = ctx.request.url().startsWith('/admin')
    const settings = await SettingsService.all()

    return {
      errors: ctx.inertia.always(this.getValidationErrors(ctx)),
      locale: ctx.inertia.always(locale),
      messages: ctx.inertia.always(i18nManager.getTranslationsFor(locale)),
      user: ctx.inertia.always(
        user
          ? {
              id: user.id,
              fullName: user.fullName,
              email: user.email,
              initials: user.initials,
              role: user.role,
              isStaff: user.isStaff,
            }
          : null
      ),
      cartCount: isAdmin || !auth ? 0 : await CartService.count(await CartService.current(ctx as HttpContext)),
      // Chỉ tải khi mở giỏ hàng nhanh (partial reload)
      cartDrawer: ctx.inertia.optional(async () =>
        CartService.summarize(await CartService.current(ctx as HttpContext), locale)
      ),
      store: settings.store,
      social: settings.social,
      analytics: settings.analytics,
      freeShippingThreshold: settings.shipping.freeShippingThreshold,
      categories: isAdmin ? [] : await NavigationService.categories(locale),
      footerPages: isAdmin ? [] : await NavigationService.footerPages(locale),
      appUrl: env.get('APP_URL'),
      turnstileSiteKey: TurnstileService.siteKey,
      googleLogin: Boolean(env.get('GOOGLE_CLIENT_ID')),
    }
  }

  flash(ctx: HttpContext) {
    const { session } = ctx as Partial<HttpContext>
    const success: string | undefined = session?.flashMessages.get('success')
    const error: string | undefined = session?.flashMessages.get('error')
    const openCart: boolean | undefined = session?.flashMessages.get('openCart')
    return { success, error, openCart }
  }

  async handle(ctx: HttpContext, next: NextFn) {
    await this.init(ctx)
    const output = await next()
    this.dispose(ctx)
    return output
  }
}

declare module '@adonisjs/inertia/types' {
  type MiddlewareSharedProps = InferSharedProps<InertiaMiddleware>
  export interface SharedProps extends MiddlewareSharedProps {}
}
