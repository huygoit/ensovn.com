import { readFileSync } from 'node:fs'
import app from '@adonisjs/core/services/app'

type RawProvince = { c: number; n: string; w: [number, string][] }

/**
 * 34 tỉnh/thành và 3.321 phường/xã theo mô hình hành chính 2 cấp (từ 01/07/2025).
 * Dữ liệu ít thay đổi nên đọc một lần vào bộ nhớ.
 */
const provinces: RawProvince[] = JSON.parse(
  readFileSync(app.makePath('database/data/provinces.json'), 'utf8')
)
const byCode = new Map(provinces.map((p) => [p.c, p]))

export default class LocationService {
  static provinces() {
    return provinces.map((p) => ({ code: p.c, name: p.n }))
  }

  static wards(provinceCode: number) {
    return (byCode.get(provinceCode)?.w ?? []).map(([code, name]) => ({ code, name }))
  }

  static provinceName(code: number) {
    return byCode.get(code)?.n ?? null
  }

  static wardName(provinceCode: number, wardCode: number) {
    return byCode.get(provinceCode)?.w.find(([code]) => code === wardCode)?.[1] ?? null
  }
}
