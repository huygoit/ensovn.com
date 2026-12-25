import type { HttpContext } from '@adonisjs/core/http'
import SettingsService from '#services/settings_service'
import NavigationService from '#services/navigation_service'
import LocationService from '#services/location_service'
import { settingsValidator } from '#validators/admin'
import { flashOk, log } from '#controllers/admin/helpers'

export default class AdminSettingsController {
  async edit({ inertia }: HttpContext) {
    return inertia.render('admin/settings/edit', {
      settings: await SettingsService.all(),
      provinces: LocationService.provinces(),
    })
  }

  async update(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(settingsValidator)
    // Mã tỉnh toàn số bị parse thành mảng nên form gửi tiền tố p
    data.shipping.provinceFees = Object.fromEntries(
      Object.entries(data.shipping.provinceFees ?? {}).map(([code, fee]) => [code.replace(/^p/, ''), fee])
    )
    for (const key of ['store', 'shipping', 'checkout', 'social', 'analytics', 'notifications'] as const) {
      await SettingsService.set(key, data[key] as never)
    }
    NavigationService.clear()
    await log(ctx, 'settings.update')
    flashOk(ctx, 'Đã lưu cài đặt')
    return ctx.response.redirect().back()
  }
}
