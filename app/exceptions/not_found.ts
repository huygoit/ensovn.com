import { Exception } from '@adonisjs/core/exceptions'

/**
 * Ném lỗi 404 để bộ xử lý lỗi hiển thị trang "Không tìm thấy"
 */
export function notFound(): never {
  throw new Exception('Not found', { status: 404, code: 'E_NOT_FOUND' })
}
