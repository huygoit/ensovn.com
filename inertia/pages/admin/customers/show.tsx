import { router } from '@inertiajs/react'
import { Link } from '@inertiajs/react'
import { Ban, ShieldCheck } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Badge, Card, DateText, Money, PageHeader, Table, Td } from '~/components/admin/ui'

const STATUS: Record<string, string> = { pending: 'Chờ xác nhận', confirmed: 'Đã xác nhận', shipping: 'Đang giao', delivered: 'Đã giao', cancelled: 'Đã huỷ', failed_delivery: 'Giao thất bại', returned: 'Đã hoàn' }

type Customer = {
  id: number
  fullName: string | null
  email: string
  phone: string | null
  isBlocked: boolean
  marketingOptIn: boolean
  emailVerified: boolean
  createdAt: string
  lastLoginAt: string | null
  failedDeliveries: number
  addresses: { id: number; fullName: string; phone: string; line: string; isDefault: boolean }[]
  orders: { code: string; total: number; status: string; createdAt: string }[]
}

export default function CustomerShow({ customer }: { customer: Customer }) {
  return (
    <>
      <PageHeader title={customer.fullName || customer.email} subtitle={customer.email} />
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Table head={['Đơn hàng', 'Tổng', 'Trạng thái', 'Ngày']}>
            {customer.orders.map((o) => (
              <tr key={o.code}>
                <Td>
                  <Link href={`/admin/orders/${o.code}`} className="font-mono font-semibold hover:text-primary">
                    {o.code}
                  </Link>
                </Td>
                <Td>
                  <Money value={o.total} />
                </Td>
                <Td>
                  <Badge status={o.status} label={STATUS[o.status] ?? o.status} />
                </Td>
                <Td>
                  <DateText iso={o.createdAt} />
                </Td>
              </tr>
            ))}
          </Table>
        </div>
        <div className="space-y-5">
          <Card>
            <h2 className="mb-3 font-bold">Thông tin</h2>
            <dl className="space-y-1.5 text-sm">
              <Row label="Điện thoại" value={customer.phone ?? '—'} />
              <Row label="Email xác thực" value={customer.emailVerified ? 'Rồi' : 'Chưa'} />
              <Row label="Nhận email tiếp thị" value={customer.marketingOptIn ? 'Có' : 'Không'} />
              <Row label="Giao thất bại" value={String(customer.failedDeliveries)} />
              <Row label="Đăng nhập gần nhất" value={<DateText iso={customer.lastLoginAt} />} />
              <Row label="Tham gia" value={<DateText iso={customer.createdAt} />} />
            </dl>
            <button
              type="button"
              onClick={() => router.put(`/admin/customers/${customer.id}`, { isBlocked: customer.isBlocked ? '0' : '1' })}
              className={`btn-sm mt-4 w-full ${customer.isBlocked ? 'btn-outline' : 'btn-primary bg-sale hover:bg-red-700'}`}
            >
              {customer.isBlocked ? <ShieldCheck size={15} /> : <Ban size={15} />} {customer.isBlocked ? 'Bỏ chặn' : 'Chặn khách hàng'}
            </button>
          </Card>
          <Card>
            <h2 className="mb-3 font-bold">Địa chỉ</h2>
            {customer.addresses.length === 0 && <p className="text-sm text-slate-400">Chưa lưu địa chỉ</p>}
            <ul className="space-y-3 text-sm">
              {customer.addresses.map((a) => (
                <li key={a.id}>
                  <p className="font-semibold">
                    {a.fullName} {a.isDefault && <span className="badge bg-primary-50 text-primary">Mặc định</span>}
                  </p>
                  <p className="text-slate-500">{a.phone}</p>
                  <p>{a.line}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  )
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  )
}

CustomerShow.layout = [AdminLayout]
