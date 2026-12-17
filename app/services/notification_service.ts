import logger from '@adonisjs/core/services/logger'
import env from '#start/env'
import type Order from '#models/order'
import type Lead from '#models/lead'
import type ProductVariant from '#models/product_variant'
import SettingsService from '#services/settings_service'
import MailService from '#services/mail_service'

const money = (value: number) => `${new Intl.NumberFormat('vi-VN').format(value)}₫`

/**
 * Thông báo nội bộ cho cửa hàng qua email và Telegram (nếu đã cấu hình)
 */
export default class NotificationService {
  static async telegram(text: string) {
    const { telegramBotToken, telegramChatId } = await SettingsService.get('notifications')
    if (!telegramBotToken || !telegramChatId) return
    try {
      await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ chat_id: telegramChatId, text, disable_web_page_preview: true }),
        signal: AbortSignal.timeout(5000),
      })
    } catch (error) {
      logger.warn({ err: error }, 'Gửi Telegram thất bại')
    }
  }

  static async newOrder(order: Order) {
    const url = `${env.get('APP_URL')}/admin/orders/${order.id}`
    const lines = [
      `Khách: ${order.customerName} - ${order.phone}`,
      `Địa chỉ: ${order.addressLine}, ${order.wardName}, ${order.provinceName}`,
      `Tổng: ${money(order.total)} (${order.paymentMethod.toUpperCase()})`,
    ]
    await Promise.all([
      MailService.staffNotice(`Đơn hàng mới ${order.code}`, lines, url),
      this.telegram([`🛒 Đơn mới ${order.code}`, ...lines, url].join('\n')),
    ])
  }

  static async newLead(lead: Lead) {
    const type = lead.type === 'dealer' ? 'đăng ký đại lý' : 'tư vấn doanh nghiệp'
    const lines = [`${lead.name} - ${lead.phone}`, lead.company ?? '', lead.message ?? ''].filter(Boolean)
    await Promise.all([
      MailService.staffNotice(`Yêu cầu ${type} mới`, lines, `${env.get('APP_URL')}/admin/leads`),
      this.telegram([`📩 Yêu cầu ${type}`, ...lines].join('\n')),
    ])
  }

  static async lowStock(variants: ProductVariant[]) {
    if (!variants.length) return
    const lines = variants.map((v) => `${v.sku}: còn ${v.stock}`)
    await Promise.all([
      MailService.staffNotice('Cảnh báo sắp hết hàng', lines, `${env.get('APP_URL')}/admin/inventory`),
      this.telegram(['⚠️ Sắp hết hàng', ...lines].join('\n')),
    ])
  }
}
