import mail from '@adonisjs/mail/services/main'
import logger from '@adonisjs/core/services/logger'
import env from '#start/env'
import type Order from '#models/order'
import type { Translatable } from '#database/json_column'
import OrderService from '#services/order_service'
import SettingsService from '#services/settings_service'

type Content = {
  subject: string
  heading: string
  intro: string[]
  outro?: string[]
  cta?: { label: string; url: string } | null
  order?: Awaited<ReturnType<typeof OrderService.present>> | null
}

const money = (value: number) => `${new Intl.NumberFormat('vi-VN').format(value)}₫`
const pick = (locale: string, vi: string, en: string) => (locale === 'en' ? en : vi)
const appUrl = () => env.get('APP_URL').replace(/\/$/, '')

/**
 * Email giao dịch gửi cho khách. Gửi nền để không chặn request; lỗi chỉ ghi log.
 */
export default class MailService {
  /** Lệnh định kỳ bật cờ này để gửi ngay, không để email nằm trong hàng đợi khi tiến trình tắt */
  static immediate = false

  static async send(to: string, locale: string, content: Content) {
    const store = await SettingsService.get('store')
    const dispatch = this.immediate ? mail.send.bind(mail) : mail.sendLater.bind(mail)
    try {
      await dispatch((message) => {
        message
          .to(to)
          .subject(content.subject)
          .htmlView('emails/message', { ...content, locale, store, money, outro: content.outro ?? [], cta: content.cta ?? null, order: content.order ?? null })
      })
    } catch (error) {
      logger.error({ err: error, to }, 'Gửi email thất bại')
    }
  }

  static async orderPlaced(order: Order) {
    const l = order.locale
    const data = await OrderService.present(order)
    const vnpay = order.paymentMethod === 'vnpay'
    await this.send(order.email, l, {
      subject: pick(l, `Xác nhận đơn hàng ${order.code}`, `Order confirmation ${order.code}`),
      heading: pick(l, 'Cảm ơn bạn đã đặt hàng!', 'Thank you for your order!'),
      intro: [
        pick(l, `Xin chào ${order.customerName},`, `Hi ${order.customerName},`),
        vnpay
          ? pick(l, 'Đơn hàng đang chờ thanh toán qua VNPay. Đơn sẽ tự huỷ nếu chưa thanh toán trong 30 phút.', 'Your order is awaiting VNPay payment. It will be cancelled automatically if unpaid within 30 minutes.')
          : pick(l, 'Enso đã nhận đơn hàng và sẽ gọi xác nhận trong giờ làm việc. Bạn thanh toán khi nhận hàng.', 'Enso has received your order and will call to confirm during business hours. You pay on delivery.'),
      ],
      order: data,
      cta: { label: pick(l, 'Xem đơn hàng', 'View order'), url: `${appUrl()}/${l}/track-order?code=${order.code}` },
      outro: [pick(l, 'Mẹo: làm khô hạt Enso mỗi 30 ngày để khử mùi tốt nhất. Chúng tôi sẽ nhắc bạn qua email.', 'Tip: dry your Enso beads every 30 days for best results. We will remind you by email.')],
    })
  }

  static async orderStatusChanged(order: Order) {
    const l = order.locale
    const texts: Record<string, [string, string]> = {
      confirmed: ['Đơn hàng đã được xác nhận và đang được chuẩn bị.', 'Your order has been confirmed and is being prepared.'],
      shipping: ['Đơn hàng đang trên đường giao tới bạn.', 'Your order is on its way.'],
      delivered: ['Đơn hàng đã giao thành công. Cảm ơn bạn đã tin dùng Enso!', 'Your order has been delivered. Thank you for choosing Enso!'],
      cancelled: ['Đơn hàng đã bị huỷ.', 'Your order has been cancelled.'],
    }
    const text = texts[order.status]
    if (!text) return
    const intro = [pick(l, ...text)]
    if (order.status === 'shipping' && order.trackingCode) {
      intro.push(pick(l, `Mã vận đơn: ${order.trackingCode} (${order.shippingCarrier ?? ''})`, `Tracking number: ${order.trackingCode} (${order.shippingCarrier ?? ''})`))
    }
    if (order.status === 'cancelled' && order.cancelReason) intro.push(pick(l, `Lý do: ${order.cancelReason}`, `Reason: ${order.cancelReason}`))
    if (order.status === 'delivered') {
      intro.push(pick(l, 'Hãy để lại đánh giá để giúp những khách hàng khác nhé.', 'Please leave a review to help other customers.'))
    }
    await this.send(order.email, l, {
      subject: pick(l, `Cập nhật đơn hàng ${order.code}`, `Order update ${order.code}`),
      heading: pick(l, `Đơn hàng ${order.code}`, `Order ${order.code}`),
      intro,
      cta: { label: pick(l, 'Xem đơn hàng', 'View order'), url: `${appUrl()}/${l}/track-order?code=${order.code}` },
    })
  }

  static async paymentReceived(order: Order) {
    const l = order.locale
    await this.send(order.email, l, {
      subject: pick(l, `Đã nhận thanh toán đơn ${order.code}`, `Payment received for ${order.code}`),
      heading: pick(l, 'Thanh toán thành công', 'Payment successful'),
      intro: [pick(l, `Enso đã nhận ${money(order.total)} cho đơn hàng ${order.code}. Đơn sẽ được xử lý ngay.`, `Enso has received ${money(order.total)} for order ${order.code}. It will be processed right away.`)],
    })
  }

  static async passwordReset(email: string, locale: string, url: string) {
    await this.send(email, locale, {
      subject: pick(locale, 'Đặt lại mật khẩu Enso', 'Reset your Enso password'),
      heading: pick(locale, 'Đặt lại mật khẩu', 'Reset password'),
      intro: [pick(locale, 'Bấm nút bên dưới để đặt mật khẩu mới. Liên kết có hiệu lực trong 60 phút.', 'Click the button below to set a new password. The link is valid for 60 minutes.')],
      cta: { label: pick(locale, 'Đặt lại mật khẩu', 'Reset password'), url },
      outro: [pick(locale, 'Nếu bạn không yêu cầu, hãy bỏ qua email này.', 'If you did not request this, please ignore this email.')],
    })
  }

  static async verifyEmail(email: string, locale: string, url: string) {
    await this.send(email, locale, {
      subject: pick(locale, 'Xác thực email tài khoản Enso', 'Verify your Enso email'),
      heading: pick(locale, 'Xác thực email', 'Verify your email'),
      intro: [pick(locale, 'Chào mừng bạn đến với Enso! Bấm nút bên dưới để xác thực email. Liên kết có hiệu lực 24 giờ.', 'Welcome to Enso! Click the button below to verify your email. The link is valid for 24 hours.')],
      cta: { label: pick(locale, 'Xác thực email', 'Verify email'), url },
    })
  }

  static async careReminder(email: string, locale: string, type: 'dry' | 'replace', productName: string, productUrl: string) {
    const dry = type === 'dry'
    await this.send(email, locale, {
      subject: dry ? pick(locale, `Đến lịch làm khô hạt ${productName}`, `Time to dry your ${productName}`) : pick(locale, `Sắp đến lúc thay hạt ${productName}`, `Time to replace your ${productName}`),
      heading: dry ? pick(locale, 'Làm khô hạt để khử mùi hiệu quả', 'Dry your beads for best results') : pick(locale, 'Hạt Enso sắp hết hạn sử dụng', 'Your Enso beads are nearly spent'),
      intro: dry
        ? [
            pick(locale, 'Đã 30 ngày kể từ lần làm khô gần nhất. Hãy phơi túi hạt dưới nắng 4-6 giờ hoặc sấy ở 60°C trong 1 giờ để phục hồi khả năng khử mùi.', "It's been 30 days. Sun-dry the pouch for 4-6 hours or dry at 60°C for 1 hour to restore its deodorizing power."),
            pick(locale, 'Chúng tôi sẽ nhắc bạn lần tiếp theo sau 30 ngày.', "We'll remind you again in 30 days."),
          ]
        : [pick(locale, 'Túi hạt của bạn đã dùng gần 12 tháng. Hãy thay túi mới để không khí luôn trong lành. Hạt cũ có thể dùng làm phân bón cho cây.', "Your pouch is almost 12 months old. Replace it to keep the air fresh. Old beads can be used as plant fertilizer.")],
      cta: { label: dry ? pick(locale, 'Xem hướng dẫn', 'View guide') : pick(locale, 'Mua túi mới', 'Buy a new pouch'), url: productUrl },
    })
  }

  static async abandonedCart(email: string, locale: string, items: string[]) {
    await this.send(email, locale, {
      subject: pick(locale, 'Bạn còn sản phẩm trong giỏ hàng', 'You left items in your cart'),
      heading: pick(locale, 'Giỏ hàng đang chờ bạn', 'Your cart is waiting'),
      intro: [pick(locale, 'Bạn đã thêm các sản phẩm sau vào giỏ nhưng chưa hoàn tất đặt hàng:', 'You added these items but have not checked out yet:'), ...items.map((i) => `• ${i}`)],
      cta: { label: pick(locale, 'Hoàn tất đơn hàng', 'Complete your order'), url: `${appUrl()}/${locale}/cart` },
    })
  }

  static async backInStock(email: string, locale: string, productName: string, productUrl: string) {
    await this.send(email, locale, {
      subject: pick(locale, `${productName} đã có hàng trở lại`, `${productName} is back in stock`),
      heading: pick(locale, 'Đã có hàng!', 'Back in stock!'),
      intro: [pick(locale, `Sản phẩm ${productName} bạn quan tâm đã có hàng trở lại. Số lượng có hạn.`, `${productName} is available again. Limited quantity.`)],
      cta: { label: pick(locale, 'Mua ngay', 'Shop now'), url: productUrl },
    })
  }

  static async questionAnswered(question: { email: string | null; authorName: string; question: string; answer: string | null; product: { slug: Translatable } }) {
    if (!question.email || !question.answer) return
    const locale = 'vi'
    await this.send(question.email, locale, {
      subject: 'Enso đã trả lời câu hỏi của bạn',
      heading: `Chào ${question.authorName},`,
      intro: [`Câu hỏi của bạn: ${question.question}`, `Trả lời từ Enso: ${question.answer}`],
      cta: { label: 'Xem sản phẩm', url: `${appUrl()}/vi/products/${question.product.slug.vi}` },
    })
  }

  /**
   * Email nội bộ cho cửa hàng
   */
  static async staffNotice(subject: string, lines: string[], url?: string) {
    const { orderEmail } = await SettingsService.get('notifications')
    if (!orderEmail) return
    await this.send(orderEmail, 'vi', { subject, heading: subject, intro: lines, cta: url ? { label: 'Mở trang quản trị', url } : null })
  }
}
