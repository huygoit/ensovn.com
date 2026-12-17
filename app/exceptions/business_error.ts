/**
 * Lỗi nghiệp vụ mang khoá bản dịch để hiển thị cho người dùng
 */
export default class BusinessError extends Error {
  constructor(
    public key: string,
    public data: Record<string, string | number> = {}
  ) {
    super(key)
  }
}
