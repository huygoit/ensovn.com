import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Card, MoneyInput, PageHeader, ResourceForm, TextInput } from '~/components/admin/ui'

type Settings = {
  store: { companyName: string; taxCode: string; businessLicense: string; address: string; phone: string; email: string; workingHours: string; moitUrl: string }
  shipping: { defaultFee: number; freeShippingThreshold: number; estimatedDays: string; provinceFees: Record<string, number> }
  checkout: { codFailedDeliveryLimit: number; codMaxAmount: number; paymentTimeoutMinutes: number; returnWindowDays: number }
  social: { facebook: string; zalo: string; messenger: string; tiktok: string; shopee: string; tiktokShop: string }
  analytics: { ga4Id: string; metaPixelId: string }
  notifications: { orderEmail: string; telegramBotToken: string; telegramChatId: string }
}

export default function SettingsEdit({ settings, provinces }: { settings: Settings; provinces: { code: number; name: string }[] }) {
  const [fees, setFees] = useState<[string, number][]>(Object.entries(settings.shipping.provinceFees))

  return (
    <>
      <PageHeader title="Cài đặt" subtitle="Thông tin cửa hàng, vận chuyển, thanh toán và thông báo" />
      <ResourceForm action="/admin/settings" method="put">
        <div className="grid gap-5 lg:grid-cols-2">
          <Card className="space-y-4">
            <h2 className="font-bold">Thông tin cửa hàng</h2>
            <TextInput label="Tên công ty" name="store.companyName" defaultValue={settings.store.companyName} required />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Mã số thuế" name="store.taxCode" defaultValue={settings.store.taxCode} />
              <TextInput label="Số giấy phép kinh doanh" name="store.businessLicense" defaultValue={settings.store.businessLicense} />
            </div>
            <TextInput label="Địa chỉ" name="store.address" defaultValue={settings.store.address} required />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Điện thoại" name="store.phone" defaultValue={settings.store.phone} required />
              <TextInput label="Email" name="store.email" type="email" defaultValue={settings.store.email} required />
            </div>
            <TextInput label="Giờ làm việc" name="store.workingHours" defaultValue={settings.store.workingHours} required />
            <TextInput label="Link xác nhận Bộ Công Thương" name="store.moitUrl" defaultValue={settings.store.moitUrl} hint="Hiện logo ở chân trang khi đã đăng ký" />
          </Card>

          <Card className="space-y-4">
            <h2 className="font-bold">Vận chuyển</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <MoneyInput label="Phí mặc định (đ)" name="shipping.defaultFee" defaultValue={settings.shipping.defaultFee} required />
              <MoneyInput label="Miễn phí từ (đ)" name="shipping.freeShippingThreshold" defaultValue={settings.shipping.freeShippingThreshold} required />
            </div>
            <TextInput label="Thời gian giao dự kiến" name="shipping.estimatedDays" defaultValue={settings.shipping.estimatedDays} required hint='Ví dụ: "2-4"' />
            <div>
              <p className="label">Phí riêng theo tỉnh</p>
              {fees.map(([code, fee], i) => (
                <div key={i} className="mb-2 flex gap-2">
                  <select defaultValue={code} onChange={(e) => setFees(fees.map((f, j) => (j === i ? [e.target.value, f[1]] : f)))} className="input" aria-label="Tỉnh">
                    {provinces.map((p) => (
                      <option key={p.code} value={p.code}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <div className="w-36">
                    <MoneyInput name={`shipping.provinceFees.p${code}`} defaultValue={fee} className="w-36" placeholder="Phí" />
                  </div>
                  <button type="button" onClick={() => setFees(fees.filter((_, j) => j !== i))} className="inline-flex items-center gap-1 text-sm text-sale">
                    <Trash2 size={14} /> Xoá
                  </button>
                </div>
              ))}
              <button type="button" onClick={() => setFees([...fees, [String(provinces[0].code), settings.shipping.defaultFee]])} className="btn-outline btn-sm mt-1">
                <Plus size={15} /> Thêm tỉnh
              </button>
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-bold">Thanh toán và đổi trả</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <MoneyInput label="COD tối đa (đ)" name="checkout.codMaxAmount" defaultValue={settings.checkout.codMaxAmount} required hint="Đơn vượt mức phải thanh toán trước" />
              <TextInput label="Số lần giao thất bại khoá COD" name="checkout.codFailedDeliveryLimit" type="number" defaultValue={settings.checkout.codFailedDeliveryLimit} required />
              <TextInput label="Hạn thanh toán VNPay (phút)" name="checkout.paymentTimeoutMinutes" type="number" defaultValue={settings.checkout.paymentTimeoutMinutes} required />
              <TextInput label="Thời hạn đổi trả (ngày)" name="checkout.returnWindowDays" type="number" defaultValue={settings.checkout.returnWindowDays} required />
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-bold">Mạng xã hội và kênh bán</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Facebook" name="social.facebook" defaultValue={settings.social.facebook} />
              <TextInput label="Zalo" name="social.zalo" defaultValue={settings.social.zalo} hint="Số điện thoại, hiện nút chat" />
              <TextInput label="Messenger" name="social.messenger" defaultValue={settings.social.messenger} />
              <TextInput label="TikTok" name="social.tiktok" defaultValue={settings.social.tiktok} />
              <TextInput label="Shopee" name="social.shopee" defaultValue={settings.social.shopee} />
              <TextInput label="TikTok Shop" name="social.tiktokShop" defaultValue={settings.social.tiktokShop} />
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-bold">Đo lường (chỉ chạy sau khi khách đồng ý cookie)</h2>
            <TextInput label="Mã GA4" name="analytics.ga4Id" defaultValue={settings.analytics.ga4Id} placeholder="G-XXXXXXXX" />
            <TextInput label="Meta Pixel" name="analytics.metaPixelId" defaultValue={settings.analytics.metaPixelId} />
          </Card>

          <Card className="space-y-4">
            <h2 className="font-bold">Thông báo đơn mới</h2>
            <TextInput label="Email nhận thông báo" name="notifications.orderEmail" type="email" defaultValue={settings.notifications.orderEmail} required />
            <TextInput label="Telegram bot token" name="notifications.telegramBotToken" defaultValue={settings.notifications.telegramBotToken} hint="Để trống nếu chưa dùng" />
            <TextInput label="Telegram chat id" name="notifications.telegramChatId" defaultValue={settings.notifications.telegramChatId} />
          </Card>
        </div>
      </ResourceForm>
    </>
  )
}

SettingsEdit.layout = [AdminLayout]
