/**
 * Định dạng tiền VND: 129.000₫
 */
export function formatPrice(value: number) {
  return `${new Intl.NumberFormat('vi-VN').format(value)}₫`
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
