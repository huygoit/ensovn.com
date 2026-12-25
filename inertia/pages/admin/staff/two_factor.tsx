import { useForm } from '@inertiajs/react'
import { ShieldCheck } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Card, PageHeader } from '~/components/admin/ui'

export default function TwoFactorSetup({ qr, secret }: { qr: string; secret: string }) {
  const form = useForm({ code: '' })
  return (
    <>
      <PageHeader title="Bật xác thực 2 lớp" subtitle="Dùng Google Authenticator hoặc ứng dụng tương thích" />
      <div className="max-w-md">
        <Card>
          <ol className="mb-4 list-decimal space-y-1 pl-5 text-sm text-slate-600">
            <li>Mở ứng dụng xác thực trên điện thoại, chọn thêm tài khoản.</li>
            <li>Quét mã QR bên dưới hoặc nhập mã thủ công.</li>
            <li>Nhập mã 6 số ứng dụng vừa tạo để xác nhận.</li>
          </ol>
          <img src={qr} alt="Mã QR xác thực 2 lớp" className="mx-auto size-48" />
          <p className="mt-2 text-center font-mono text-xs break-all text-slate-400">{secret}</p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              form.post('/admin/account/2fa')
            }}
            className="mt-4 space-y-3"
          >
            <input
              value={form.data.code}
              onChange={(e) => form.setData('code', e.target.value)}
              inputMode="numeric"
              maxLength={6}
              placeholder="Mã 6 số"
              className="input text-center font-mono text-lg tracking-widest"
              aria-label="Mã xác thực"
              required
            />
            {form.errors.code && <p className="field-error">{form.errors.code}</p>}
            <button type="submit" disabled={form.processing} className="btn-primary w-full">
              <ShieldCheck size={16} /> Xác nhận và bật
            </button>
          </form>
        </Card>
      </div>
    </>
  )
}

TwoFactorSetup.layout = [AdminLayout]
