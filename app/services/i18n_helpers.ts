import type { Translatable } from '#database/json_column'

export const LOCALES = ['vi', 'en'] as const
export type Locale = (typeof LOCALES)[number]

/**
 * Lấy nội dung theo ngôn ngữ, thiếu bản tiếng Anh thì dùng tiếng Việt
 */
export function tr(value: Translatable | null | undefined, locale: string): string {
  if (!value) return ''
  return (locale === 'en' ? value.en : value.vi) || value.vi || value.en || ''
}

/**
 * Tạo slug không dấu từ tiếng Việt
 */
export function slugify(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
