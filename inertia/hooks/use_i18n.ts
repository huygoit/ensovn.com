import { usePage } from '@inertiajs/react'
import { localePath } from '~/lib/format'

/**
 * Lấy bản dịch từ shared props do server gửi xuống.
 * Hỗ trợ thay biến đơn giản dạng {name}, thiếu khoá thì trả về chính khoá.
 */
export function useI18n() {
  const { props } = usePage()
  const messages = props.messages as Record<string, string>
  const locale = props.locale as string

  function t(key: string, data: Record<string, string | number> = {}) {
    const message = messages[`messages.${key}`] ?? key
    return message.replace(/\{(\w+)\}/g, (_, name) => String(data[name] ?? `{${name}}`))
  }

  return { t, locale, path: (p: string) => localePath(locale, p) }
}
