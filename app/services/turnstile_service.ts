import env from '#start/env'

/**
 * Cloudflare Turnstile chống spam form. Chưa cấu hình khoá thì bỏ qua kiểm tra.
 */
export default class TurnstileService {
  static get siteKey() {
    return env.get('TURNSTILE_SITE_KEY') ?? null
  }

  static async verify(token: unknown, ip: string) {
    const secret = env.get('TURNSTILE_SECRET_KEY')
    if (!secret) return true
    if (typeof token !== 'string' || !token) return false

    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    })
    const result = (await response.json()) as { success: boolean }
    return result.success
  }
}
