import { createHash, randomBytes } from 'node:crypto'
import { DateTime } from 'luxon'
import UserToken from '#models/user_token'

type TokenType = 'password_reset' | 'email_verify'

const hash = (token: string) => createHash('sha256').update(token).digest('hex')

/**
 * Token dùng một lần cho đặt lại mật khẩu và xác thực email. Chỉ lưu bản băm.
 */
export default class TokenService {
  static async issue(userId: number, type: TokenType, minutes: number) {
    await UserToken.query().where('user_id', userId).where('type', type).delete()
    const token = randomBytes(32).toString('base64url')
    await UserToken.create({ userId, type, tokenHash: hash(token), expiresAt: DateTime.now().plus({ minutes }) })
    return token
  }

  /**
   * Trả về userId nếu token hợp lệ, đồng thời xoá token
   */
  static async consume(token: string, type: TokenType) {
    const record = await UserToken.query().where('token_hash', hash(token)).where('type', type).first()
    if (!record) return null
    await record.delete()
    return record.expiresAt > DateTime.now() ? record.userId : null
  }

  static async peek(token: string, type: TokenType) {
    const record = await UserToken.query().where('token_hash', hash(token)).where('type', type).first()
    return record && record.expiresAt > DateTime.now() ? record.userId : null
  }
}
