import { column } from '@adonisjs/lucid/orm'

/**
 * Nội dung song ngữ lưu trong cột jsonb
 */
export type Translatable = { vi: string; en: string }

export type ProductSpec = { label: Translatable; value: Translatable }

/**
 * Cột jsonb: driver pg tự parse khi đọc, nhưng khi ghi mảng sẽ bị hiểu nhầm
 * thành kiểu mảng của Postgres, nên phải tự JSON.stringify
 */
export function jsonColumn() {
  return column({
    prepare: (value: unknown) => (value === null || value === undefined ? null : JSON.stringify(value)),
  })
}
