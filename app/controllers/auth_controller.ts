import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import env from '#start/env'
import User from '#models/user'
import NewsletterSubscriber from '#models/newsletter_subscriber'
import BusinessError from '#exceptions/business_error'
import CartService from '#services/cart_service'
import TokenService from '#services/token_service'
import TotpService from '#services/totp_service'
import MailService from '#services/mail_service'
import TurnstileService from '#services/turnstile_service'
import AuditService from '#services/audit_service'
import {
  forgotPasswordValidator,
  loginValidator,
  resetPasswordValidator,
  signupValidator,
  twoFactorValidator,
} from '#validators/auth'

/**
 * Chỉ cho phép chuyển hướng tới đường dẫn nội bộ để tránh open redirect
 */
function safeNext(next: unknown) {
  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') ? next : null
}

export default class AuthController {
  showLogin({ inertia, request }: HttpContext) {
    return inertia.render('auth/login', { next: safeNext(request.input('next')) })
  }

  async login(ctx: HttpContext) {
    const { request, auth, session, i18n } = ctx
    const { email, password, remember, next } = await request.validateUsing(loginValidator)

    let user: User
    try {
      user = await User.verifyCredentials(email, password)
    } catch {
      throw new BusinessError('auth.invalidCredentials')
    }
    if (user.isBlocked) throw new BusinessError('auth.blocked')

    await auth.use('web').login(user, Boolean(remember))
    session.forget('2fa_passed')
    await this.afterLogin(ctx, user)

    if (user.isStaff && user.twoFactorEnabled) return ctx.response.redirect(`/${i18n.locale}/login/2fa`)
    if (user.isStaff) await AuditService.log(ctx, 'auth.login', { type: 'user', id: user.id })
    return ctx.response.redirect(safeNext(next) ?? (user.isStaff ? '/admin' : `/${i18n.locale}/account`))
  }

  showSignup({ inertia }: HttpContext) {
    return inertia.render('auth/signup', {})
  }

  async signup(ctx: HttpContext) {
    const { request, auth, i18n } = ctx
    const { turnstileToken, consent: _consent, passwordConfirmation: _confirm, ...payload } = await request.validateUsing(signupValidator)
    if (!(await TurnstileService.verify(turnstileToken, request.ip()))) throw new BusinessError('common.captchaFailed')

    const user = await User.create({
      fullName: payload.fullName,
      email: payload.email,
      password: payload.password,
      locale: i18n.locale,
      marketingOptIn: Boolean(payload.marketingOptIn),
      role: 'customer',
    })
    if (payload.marketingOptIn) {
      await NewsletterSubscriber.updateOrCreate({ email: user.email }, { email: user.email, locale: i18n.locale, unsubscribedAt: null })
    }
    await auth.use('web').login(user)
    await this.afterLogin(ctx, user)
    await this.sendVerification(user, i18n.locale)

    ctx.session.flash('success', i18n.t('messages.auth.welcome', { name: user.fullName ?? '' }))
    return ctx.response.redirect(`/${i18n.locale}/account`)
  }

  async logout({ auth, response, session, i18n }: HttpContext) {
    await auth.use('web').logout()
    session.forget('2fa_passed')
    return response.redirect(`/${i18n?.locale ?? 'vi'}`)
  }

  showForgot({ inertia }: HttpContext) {
    return inertia.render('auth/forgot_password', {})
  }

  /**
   * Luôn báo đã gửi để không lộ email nào có tài khoản
   */
  async forgot({ request, i18n, session, response }: HttpContext) {
    const { email, turnstileToken } = await request.validateUsing(forgotPasswordValidator)
    if (!(await TurnstileService.verify(turnstileToken, request.ip()))) throw new BusinessError('common.captchaFailed')
    const user = await User.findBy('email', email)
    if (user && !user.isBlocked) {
      const token = await TokenService.issue(user.id, 'password_reset', 60)
      await MailService.passwordReset(user.email, i18n.locale, `${env.get('APP_URL')}/${i18n.locale}/reset-password/${token}`)
    }
    session.flash('success', i18n.t('messages.auth.forgotSent'))
    return response.redirect().back()
  }

  async showReset({ inertia, params, i18n, session, response }: HttpContext) {
    if (!(await TokenService.peek(params.token, 'password_reset'))) {
      session.flash('error', i18n.t('messages.auth.tokenInvalid'))
      return response.redirect(`/${i18n.locale}/forgot-password`)
    }
    return inertia.render('auth/reset_password', { token: params.token })
  }

  async reset({ request, i18n, session, response }: HttpContext) {
    const { token, password } = await request.validateUsing(resetPasswordValidator)
    const userId = await TokenService.consume(token, 'password_reset')
    if (!userId) throw new BusinessError('auth.tokenInvalid')
    const user = await User.findOrFail(userId)
    user.password = password
    // Nhận được email đặt lại mật khẩu cũng chứng minh sở hữu email
    user.emailVerifiedAt ??= DateTime.now()
    await user.save()
    session.flash('success', i18n.t('messages.auth.resetDone'))
    return response.redirect(`/${i18n.locale}/login`)
  }

  async verifyEmail({ params, i18n, session, response }: HttpContext) {
    const userId = await TokenService.consume(params.token, 'email_verify')
    if (!userId) {
      session.flash('error', i18n.t('messages.auth.tokenInvalid'))
      return response.redirect(`/${i18n.locale}`)
    }
    await User.query().where('id', userId).update({ emailVerifiedAt: DateTime.now().toSQL() })
    session.flash('success', i18n.t('messages.auth.verifyDone'))
    return response.redirect(`/${i18n.locale}/account`)
  }

  async resendVerification({ auth, i18n, session, response }: HttpContext) {
    const user = auth.getUserOrFail()
    if (!user.emailVerifiedAt) await this.sendVerification(user, i18n.locale)
    session.flash('success', i18n.t('messages.auth.verifySent', { email: user.email }))
    return response.redirect().back()
  }

  async googleRedirect({ ally, request, session }: HttpContext) {
    session.put('oauth_locale', request.input('locale') === 'en' ? 'en' : 'vi')
    session.put('oauth_next', safeNext(request.input('next')) ?? '')
    return ally.use('google').redirect()
  }

  async googleCallback(ctx: HttpContext) {
    const { ally, session, auth, response } = ctx
    const locale: string = session.pull('oauth_locale', 'vi')
    const next = safeNext(session.pull('oauth_next'))
    const google = ally.use('google')

    if (google.accessDenied() || google.stateMisMatch() || google.hasError()) {
      session.flash('error', ctx.i18n.t('messages.auth.googleFailed'))
      return response.redirect(`/${locale}/login`)
    }

    const profile = await google.user()
    if (!profile.email || profile.emailVerificationState !== 'verified') {
      session.flash('error', ctx.i18n.t('messages.auth.googleFailed'))
      return response.redirect(`/${locale}/login`)
    }

    let user = await User.query().where('google_id', profile.id).orWhere('email', profile.email.toLowerCase()).first()
    if (!user) {
      user = await User.create({
        email: profile.email.toLowerCase(),
        fullName: profile.name,
        googleId: profile.id,
        emailVerifiedAt: DateTime.now(),
        locale,
        role: 'customer',
      })
    } else {
      user.googleId ??= profile.id
      user.emailVerifiedAt ??= DateTime.now()
      await user.save()
    }
    if (user.isBlocked) {
      session.flash('error', ctx.i18n.t('messages.auth.blocked'))
      return response.redirect(`/${locale}/login`)
    }

    await auth.use('web').login(user)
    await this.afterLogin(ctx, user)
    if (user.isStaff && user.twoFactorEnabled) return response.redirect(`/${locale}/login/2fa`)
    return response.redirect(next ?? (user.isStaff ? '/admin' : `/${locale}/account`))
  }

  showTwoFactor({ inertia, auth, response, i18n }: HttpContext) {
    if (!auth.user?.twoFactorEnabled) return response.redirect(`/${i18n.locale}/login`)
    return inertia.render('auth/two_factor', {})
  }

  async verifyTwoFactor(ctx: HttpContext) {
    const user = ctx.auth.getUserOrFail()
    const { code } = await ctx.request.validateUsing(twoFactorValidator)
    if (!user.twoFactorSecret || !TotpService.verify(user.twoFactorSecret, code)) {
      throw new BusinessError('auth.twoFactorInvalid')
    }
    ctx.session.put('2fa_passed', user.id)
    await AuditService.log(ctx, 'auth.login', { type: 'user', id: user.id })
    return ctx.response.redirect('/admin')
  }

  private async afterLogin(ctx: HttpContext, user: User) {
    await CartService.mergeGuestCart(ctx, user.id)
    user.lastLoginAt = DateTime.now()
    await user.save()
  }

  private async sendVerification(user: User, locale: string) {
    const token = await TokenService.issue(user.id, 'email_verify', 60 * 24)
    await MailService.verifyEmail(user.email, locale, `${env.get('APP_URL')}/${locale}/verify-email/${token}`)
  }
}
