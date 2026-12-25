import { randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'
import drive from '@adonisjs/drive/services/main'
import type { MultipartFile } from '@adonisjs/core/bodyparser'

const SIZES = [400, 800, 1200] as const

export const IMAGE_RULES = { size: '8mb', extnames: ['jpg', 'jpeg', 'png', 'webp', 'avif'] }

/**
 * Lưu ảnh upload thành nhiều kích thước WebP, trả về đường dẫn gốc không đuôi
 */
export default class ImageService {
  static async store(file: MultipartFile, folder: string) {
    if (!file.tmpPath) throw new Error('Upload chưa được lưu tạm')
    const input = await readFile(file.tmpPath)
    const base = `${folder}/${randomUUID()}`

    for (const width of SIZES) {
      const output = await sharp(input)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer()
      await drive.use().put(`${base}-${width}.webp`, output)
    }
    return base
  }

  static async remove(base: string | null | undefined) {
    if (!base || base.startsWith('/')) return
    for (const width of SIZES) {
      await drive.use().delete(`${base}-${width}.webp`).catch(() => {})
    }
  }

  /**
   * Sao chép bộ ảnh WebP sang đường dẫn mới, dùng khi nhân bản sản phẩm
   */
  static async copy(base: string | null | undefined, folder: string) {
    if (!base || base.startsWith('/')) return base ?? null
    const next = `${folder}/${randomUUID()}`
    const disk = drive.use()
    let copied = false
    for (const width of SIZES) {
      const from = `${base}-${width}.webp`
      if (await disk.exists(from)) {
        await disk.put(`${next}-${width}.webp`, await disk.getBytes(from))
        copied = true
      }
    }
    return copied ? next : null
  }

  /**
   * Lưu file tài liệu (PDF chứng nhận) nguyên bản
   */
  static async storeFile(file: MultipartFile, folder: string) {
    if (!file.tmpPath) throw new Error('Upload chưa được lưu tạm')
    const key = `${folder}/${randomUUID()}.${file.extname}`
    await drive.use().put(key, await readFile(file.tmpPath))
    return `/uploads/${key}`
  }
}
