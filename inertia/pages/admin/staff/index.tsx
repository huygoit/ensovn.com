import { useState } from 'react'
import { router, useForm } from '@inertiajs/react'
import { Pencil, Save, Shield, ShieldOff, UserPlus, X } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Badge, Card, PageHeader, Table, Td, TextInput } from '~/components/admin/ui'

type Staff = { id: number; fullName: string | null; email: string; role: string; isBlocked: boolean; twoFactor: boolean; isSelf: boolean }

export default function StaffIndex({ staff, self }: { staff: Staff[]; self: { id: number; twoFactor: boolean } }) {
  const [editing, setEditing] = useState<number | null>(null)
  const form = useForm({ fullName: '', email: '', password: '', role: 'staff', isBlocked: false })

  return (
    <>
      <PageHeader title="Nhân viên" subtitle="Tài khoản truy cập trang quản trị" />
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Table head={['Nhân viên', 'Vai trò', 'Bảo mật', '']}>
            {staff.map((s) => (
              <tr key={s.id}>
                <Td>
                  <span className="font-semibold">{s.fullName}</span>
                  <span className="block text-xs text-slate-400">{s.email}</span>
                </Td>
                <Td>
                  <Badge status={s.role === 'admin' ? 'active' : 'pending'} label={s.role === 'admin' ? 'Quản trị' : 'Nhân viên'} />
                  {s.isBlocked && <Badge status="rejected" label="Đã khoá" />}
                </Td>
                <Td>{s.twoFactor ? <span className="text-accent-dark">2FA</span> : <span className="text-slate-400">Chưa bật 2FA</span>}</Td>
                <Td>
                  <button type="button" onClick={() => setEditing(editing === s.id ? null : s.id)} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                    <Pencil size={14} /> Sửa
                  </button>
                </Td>
              </tr>
            ))}
          </Table>
          {editing && <EditStaff staff={staff.find((s) => s.id === editing)!} onClose={() => setEditing(null)} />}
        </div>

        <div className="space-y-5">
          <Card>
            <h2 className="mb-3 font-bold">Thêm nhân viên</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                form.post('/admin/staff', { onSuccess: () => form.reset() })
              }}
              className="space-y-3"
            >
              <TextInput label="Họ tên" name="fullName" value={form.data.fullName} onChange={(e) => form.setData('fullName', e.target.value)} required />
              <TextInput label="Email" name="email" type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} required />
              <TextInput label="Mật khẩu" name="password" type="text" value={form.data.password} onChange={(e) => form.setData('password', e.target.value)} required hint="Tối thiểu 8 ký tự" />
              <select value={form.data.role} onChange={(e) => form.setData('role', e.target.value)} className="input" aria-label="Vai trò">
                <option value="staff">Nhân viên</option>
                <option value="admin">Quản trị</option>
              </select>
              <button type="submit" disabled={form.processing} className="btn-primary w-full">
                <UserPlus size={16} /> Thêm
              </button>
            </form>
          </Card>

          <Card>
            <h2 className="mb-2 font-bold">Xác thực 2 lớp của bạn</h2>
            {self.twoFactor ? (
              <DisableTwoFactor />
            ) : (
              <a href="/admin/account/2fa" className="btn-outline btn-sm">
                <Shield size={15} /> Bật xác thực 2 lớp
              </a>
            )}
          </Card>
        </div>
      </div>
    </>
  )
}

function EditStaff({ staff, onClose }: { staff: Staff; onClose: () => void }) {
  const form = useForm({ fullName: staff.fullName ?? '', email: staff.email, password: '', role: staff.role, isBlocked: staff.isBlocked })
  return (
    <Card className="mt-4">
      <h2 className="mb-3 font-bold">Sửa {staff.email}</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          form.put(`/admin/staff/${staff.id}`, { onSuccess: onClose })
        }}
        className="grid gap-3 sm:grid-cols-2"
      >
        <TextInput label="Họ tên" name="fullName" value={form.data.fullName} onChange={(e) => form.setData('fullName', e.target.value)} required />
        <TextInput label="Email" name="email" value={staff.email} readOnly />
        <TextInput label="Mật khẩu mới" name="password" value={form.data.password} onChange={(e) => form.setData('password', e.target.value)} hint="Để trống nếu giữ nguyên" />
        <div>
          <label className="label">Vai trò</label>
          <select value={form.data.role} onChange={(e) => form.setData('role', e.target.value)} className="input">
            <option value="staff">Nhân viên</option>
            <option value="admin">Quản trị</option>
          </select>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.data.isBlocked} onChange={(e) => form.setData('isBlocked', e.target.checked)} className="size-4 accent-primary" /> Khoá tài khoản
        </label>
        <div className="flex gap-2 sm:col-span-2">
          <button type="submit" disabled={form.processing} className="btn-primary btn-sm">
            <Save size={15} /> Lưu
          </button>
          <button type="button" onClick={onClose} className="btn-ghost btn-sm">
            <X size={15} /> Huỷ
          </button>
        </div>
      </form>
    </Card>
  )
}

function DisableTwoFactor() {
  const [code, setCode] = useState('')
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        router.delete('/admin/account/2fa', { data: { code } })
      }}
      className="flex gap-2"
    >
      <input value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" maxLength={6} placeholder="Mã 6 số" className="input h-10" aria-label="Mã xác thực" required />
      <button type="submit" className="btn-outline btn-sm shrink-0">
        <ShieldOff size={15} /> Tắt 2FA
      </button>
    </form>
  )
}

StaffIndex.layout = [AdminLayout]
