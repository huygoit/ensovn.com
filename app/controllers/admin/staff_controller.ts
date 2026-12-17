import type { HttpContext } from '@adonisjs/core/http'
import QRCode from 'qrcode'
import User from '#models/user'
import TotpService from '#services/totp_service'
import { staffValidator, twoFactorValidator } from '#validators/admin'
import { flashOk, log } from '#controllers/admin/helpers'
import BusinessError from '#exceptions/business_error'

export default class AdminStaffController {
  async index({ inertia, auth }: HttpContext) {
    const staff = await User.query().whereIn('role', ['staff', 'admin']).orderBy('created_at')
    return inertia.render('admin/staff/index', {
      staff: staff.map((u) => ({
        id: u.id,
        fullName: u.fullName,
        email: u.email,
        role: u.role,
        isBlocked: u.isBlocked,
        twoFactor: u.twoFactorEnabled,
        isSelf: u.id === auth.user!.id,
      })),
      self: { id: auth.user!.id, twoFactor: auth.user!.twoFactorEnabled },
    })
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(staffValidator)
    const exists = await User.findBy('email', data.email)
    if (exists) throw new BusinessError('auth.emailTaken')
    if (!data.password) throw new BusinessError('auth.invalidCredentials')
    const user = await User.create({
      fullName: data.fullName,
      email: data.email,
      password: data.password!,
      role: data.role,
      isBlocked: Boolean(data.isBlocked),
    })
    await log(ctx, 'staff.create', { type: 'user', id: user.id })
    flashOk(ctx, 'Đã thêm nhân viên')
    return ctx.response.redirect().back()
  }

  async update(ctx: HttpContext) {
    const user = await User.query().where('id', ctx.params.id).whereIn('role', ['staff', 'admin']).firstOrFail()
    const data = await ctx.request.validateUsing(staffValidator)

    // Không để hệ thống mất admin cuối cùng
    if (user.role === 'admin' && (data.role !== 'admin' || data.isBlocked)) {
      const admins = await User.query().where('role', 'admin').where('is_blocked', false).whereNot('id', user.id).count('* as total')
      if (Number(admins[0].$extras.total) === 0) throw new BusinessError('account.lastAdmin')
    }
    user.merge({ fullName: data.fullName, role: data.role, isBlocked: Boolean(data.isBlocked) })
    if (data.password) user.password = data.password
    await user.save()
    await log(ctx, 'staff.update', { type: 'user', id: user.id })
    flashOk(ctx, 'Đã cập nhật nhân viên')
    return ctx.response.redirect().back()
  }

  /**
   * Bước 1 bật 2FA: tạo secret tạm, hiện mã QR để quét
   */
  async setupTwoFactor(ctx: HttpContext) {
    const secret = TotpService.generateSecret()
    ctx.session.put('2fa_setup_secret', secret)
    const qr = await QRCode.toDataURL(TotpService.otpauthUrl(secret, ctx.auth.user!.email), { margin: 1, width: 240 })
    return ctx.inertia.render('admin/staff/two_factor', { qr, secret })
  }

  async enableTwoFactor(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(twoFactorValidator)
    const secret = ctx.session.get('2fa_setup_secret')
    if (!secret || !TotpService.verify(secret, data.code)) throw new BusinessError('auth.invalidTwoFactor')
    const user = ctx.auth.user!
    user.twoFactorSecret = secret
    user.twoFactorEnabled = true
    await user.save()
    ctx.session.forget('2fa_setup_secret')
    ctx.session.put('2fa_passed', user.id)
    await log(ctx, 'staff.2fa_enable', { type: 'user', id: user.id })
    flashOk(ctx, 'Đã bật xác thực 2 lớp')
    return ctx.response.redirect('/admin/staff')
  }

  async disableTwoFactor(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(twoFactorValidator)
    const user = ctx.auth.user!
    if (!user.twoFactorSecret || !TotpService.verify(user.twoFactorSecret, data.code)) {
      throw new BusinessError('auth.invalidTwoFactor')
    }
    user.twoFactorEnabled = false
    user.twoFactorSecret = null
    await user.save()
    await log(ctx, 'staff.2fa_disable', { type: 'user', id: user.id })
    flashOk(ctx, 'Đã tắt xác thực 2 lớp')
    return ctx.response.redirect('/admin/staff')
  }
}
