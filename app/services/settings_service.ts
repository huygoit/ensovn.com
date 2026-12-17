import Setting from '#models/setting'

/**
 * Giá trị mặc định, admin ghi đè trong trang Cài đặt
 */
export const DEFAULT_SETTINGS = {
  store: {
    companyName: 'Công ty TNHH Enso Dana',
    taxCode: '',
    businessLicense: '',
    address: '100 Lê Sỹ, phường Hoà Xuân, TP. Đà Nẵng',
    phone: '0852795939',
    email: 'mail@ensodana.vn',
    workingHours: '8:00 - 17:30, Thứ 2 - Thứ 7',
    // Link trang xác nhận đã thông báo với Bộ Công Thương
    moitUrl: '',
  },
  shipping: {
    defaultFee: 30000,
    freeShippingThreshold: 500000,
    // Phí riêng theo mã tỉnh, ví dụ nội thành Đà Nẵng
    provinceFees: { '48': 15000 } as Record<string, number>,
    estimatedDays: '2-4',
  },
  checkout: {
    // Quá số lần giao thất bại này thì không cho chọn COD
    codFailedDeliveryLimit: 2,
    // Đơn trên mức này bắt buộc thanh toán trước
    codMaxAmount: 3000000,
    paymentTimeoutMinutes: 30,
    returnWindowDays: 7,
  },
  social: {
    facebook: '',
    zalo: '0852795939',
    messenger: '',
    tiktok: '',
    shopee: '',
    tiktokShop: '',
  },
  analytics: {
    ga4Id: '',
    metaPixelId: '',
  },
  notifications: {
    // Email nhận thông báo đơn mới
    orderEmail: 'mail@ensodana.vn',
    telegramBotToken: '',
    telegramChatId: '',
  },
}

export type Settings = typeof DEFAULT_SETTINGS
export type SettingKey = keyof Settings

let cache: Settings | null = null

export default class SettingsService {
  static async all(): Promise<Settings> {
    if (cache) return cache
    const rows = await Setting.all()
    const merged = structuredClone(DEFAULT_SETTINGS) as Record<string, any>
    for (const row of rows) {
      if (row.key in merged) merged[row.key] = { ...merged[row.key], ...row.value }
    }
    cache = merged as Settings
    return cache
  }

  static async get<K extends SettingKey>(key: K): Promise<Settings[K]> {
    return (await this.all())[key]
  }

  static async set<K extends SettingKey>(key: K, value: Settings[K]) {
    await Setting.updateOrCreate({ key }, { key, value })
    cache = null
  }
}
