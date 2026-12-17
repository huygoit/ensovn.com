/*
|--------------------------------------------------------------------------
| Giới hạn tần suất request
|--------------------------------------------------------------------------
*/

import limiter from '@adonisjs/limiter/services/main'
// Nạp khai báo kiểu store cho cả tsconfig phía frontend (vốn không bao gồm thư mục config)
import type {} from '#config/limiter'

/**
 * Đăng nhập, đăng ký: tối đa 5 lần mỗi phút theo IP, vượt quá thì khoá 15 phút
 */
export const authThrottle = limiter.define('auth', (ctx) => {
  return limiter.allowRequests(5).every('1 minute').blockFor('15 mins').usingKey(ctx.request.ip())
})
