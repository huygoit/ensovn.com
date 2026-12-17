import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

const BASE32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'

function base32Encode(buffer: Buffer) {
  let bits = ''
  for (const byte of buffer) bits += byte.toString(2).padStart(8, '0')
  let output = ''
  for (let i = 0; i + 5 <= bits.length; i += 5) output += BASE32[Number.parseInt(bits.slice(i, i + 5), 2)]
  return output
}

function base32Decode(input: string) {
  let bits = ''
  for (const char of input.replace(/=+$/, '').toUpperCase()) {
    const index = BASE32.indexOf(char)
    if (index === -1) continue
    bits += index.toString(2).padStart(5, '0')
  }
  const bytes: number[] = []
  for (let i = 0; i + 8 <= bits.length; i += 8) bytes.push(Number.parseInt(bits.slice(i, i + 8), 2))
  return Buffer.from(bytes)
}

/**
 * Mã xác thực 2 lớp theo chuẩn TOTP (RFC 6238), tương thích Google Authenticator
 */
export default class TotpService {
  static generateSecret() {
    return base32Encode(randomBytes(20))
  }

  static otpauthUrl(secret: string, account: string) {
    const issuer = 'Enso Admin'
    return `otpauth://totp/${encodeURIComponent(`${issuer}:${account}`)}?secret=${secret}&issuer=${encodeURIComponent(issuer)}`
  }

  static code(secret: string, counter: number) {
    const buffer = Buffer.alloc(8)
    buffer.writeBigUInt64BE(BigInt(counter))
    const hmac = createHmac('sha1', base32Decode(secret)).update(buffer).digest()
    const offset = hmac[hmac.length - 1] & 0xf
    const value = (hmac.readUInt32BE(offset) & 0x7fffffff) % 1_000_000
    return value.toString().padStart(6, '0')
  }

  /**
   * Chấp nhận lệch ±1 bước 30 giây do đồng hồ điện thoại
   */
  static verify(secret: string, token: string) {
    const counter = Math.floor(Date.now() / 30_000)
    const input = Buffer.from(token.trim())
    return [-1, 0, 1].some((drift) => {
      const expected = Buffer.from(this.code(secret, counter + drift))
      return expected.length === input.length && timingSafeEqual(expected, input)
    })
  }
}
