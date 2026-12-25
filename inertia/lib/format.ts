/**
 * Định dạng tiền VND: 129.000₫
 */
export function formatPrice(value: number) {
  return `${new Intl.NumberFormat('vi-VN').format(value)}₫`
}

/** Chỉ giữ chữ số từ chuỗi tiền người dùng nhập */
export function moneyDigits(value: string) {
  return value.replace(/\D/g, '')
}

/** Hiển thị số tiền theo kiểu Việt Nam: 129.000 */
export function formatMoneyInput(value: string | number | null | undefined) {
  if (value === null || value === undefined || value === '') return ''
  const digits = moneyDigits(String(value))
  if (!digits) return ''
  return new Intl.NumberFormat('vi-VN').format(Number(digits))
}

export function formatDate(iso: string | null | undefined, locale: string, withTime = false) {
  if (!iso) return ''
  // Cố định múi giờ để server render và trình duyệt cho cùng kết quả
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  }).format(new Date(iso))
}

export function discountPercent(price: number, compareAt: number | null) {
  if (!compareAt || compareAt <= price) return 0
  return Math.round((1 - price / compareAt) * 100)
}

/**
 * Thêm tiền tố ngôn ngữ cho đường dẫn nội bộ, bỏ qua link ngoài
 */
export function localePath(locale: string, path: string) {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path
  if (/^\/(vi|en)(\/|$|\?)/.test(path)) return path
  return `/${locale}${path === '/' ? '' : path.startsWith('/') ? path : `/${path}`}`
}

/** Đường dẫn danh mục hoặc trang tất cả sản phẩm */
export function catalogPath(categorySlug?: string | null) {
  return categorySlug ? `/products/${categorySlug}` : '/products'
}
