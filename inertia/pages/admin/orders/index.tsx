import { useState } from 'react'
import { Link, router } from '@inertiajs/react'
import { Check, Download, Truck, X } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Badge, DateText, EmptyRow, Money, PageHeader, Pager, SearchForm, SelectFilter, Table, Td } from '~/components/admin/ui'

const STATUS: Record<string, string> = {
  pending: 'Chờ xác nhận',
  confirmed: 'Đã xác nhận',
  shipping: 'Đang giao',
  delivered: 'Đã giao',
  cancelled: 'Đã huỷ',
  failed_delivery: 'Giao thất bại',
  returned: 'Đã hoàn',
}
const PAYMENT: Record<string, string> = { unpaid: 'Chưa thanh toán', paid: 'Đã thanh toán', failed: 'Thất bại', refunded: 'Đã hoàn tiền' }

type Row = { code: string; customerName: string; phone: string; total: number; status: string; paymentMethod: string; paymentStatus: string; createdAt: string }

export default function OrdersIndex({ orders, meta, filters }: { orders: Row[]; meta: { currentPage: number; lastPage: number; total: number }; filters: Record<string, string> }) {
  const [picked, setPicked] = useState<string[]>([])
  const all = orders.map((o) => o.code)

  function bulk(status: string) {
    if (!picked.length) return
    router.post('/admin/orders/bulk-status', { codes: picked, status }, { preserveScroll: true, onSuccess: () => setPicked([]) })
  }

  return (
    <>
      <PageHeader
        title="Đơn hàng"
        subtitle={`${meta.total} đơn`}
        action={
          <a href="/admin/orders/export" className="btn-outline btn-sm">
            <Download size={15} /> Xuất CSV
          </a>
        }
      />
      <div className="mb-4">
        <SearchForm
          placeholder="Mã đơn, tên, SĐT, email..."
          extra={
            <>
              <SelectFilter name="status" value={filters.status} options={[{ value: '', label: 'Mọi trạng thái' }, ...Object.entries(STATUS).map(([value, label]) => ({ value, label }))]} />
              <SelectFilter name="payment" value={filters.payment} options={[{ value: '', label: 'Mọi thanh toán' }, ...Object.entries(PAYMENT).map(([value, label]) => ({ value, label }))]} />
              <input type="date" name="from" defaultValue={filters.from} className="input h-10 w-auto" aria-label="Từ ngày" />
              <input type="date" name="to" defaultValue={filters.to} className="input h-10 w-auto" aria-label="Đến ngày" />
            </>
          }
        />
      </div>

      {picked.length > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl bg-primary-50 px-4 py-2.5 text-sm">
          <span className="font-semibold text-primary">Đã chọn {picked.length} đơn</span>
          {(
            [
              ['confirmed', Check],
              ['shipping', Truck],
              ['delivered', Check],
              ['cancelled', X],
            ] as const
          ).map(([s, Icon]) => (
            <button key={s} type="button" onClick={() => bulk(s)} className="btn-outline h-8 px-3 text-xs">
              <Icon size={13} /> {STATUS[s]}
            </button>
          ))}
        </div>
      )}

      <Table head={['', 'Mã đơn', 'Khách hàng', 'Tổng', 'Thanh toán', 'Trạng thái', 'Ngày']}>
        {orders.length === 0 && <EmptyRow cols={7} />}
        {orders.map((o) => (
          <tr key={o.code}>
            <Td>
              <input
                type="checkbox"
                checked={picked.includes(o.code)}
                onChange={(e) => setPicked(e.target.checked ? [...picked, o.code] : picked.filter((c) => c !== o.code))}
                aria-label={`Chọn đơn ${o.code}`}
                className="size-4 accent-primary"
              />
            </Td>
            <Td>
              <Link href={`/admin/orders/${o.code}`} className="font-mono font-semibold text-ink hover:text-primary">
                {o.code}
              </Link>
            </Td>
            <Td>
              {o.customerName}
              <span className="block text-xs text-slate-400">{o.phone}</span>
            </Td>
            <Td>
              <Money value={o.total} />
            </Td>
            <Td>
              <span className="uppercase">{o.paymentMethod}</span>
              <span className="block text-xs text-slate-400">{PAYMENT[o.paymentStatus] ?? o.paymentStatus}</span>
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
      {orders.length > 0 && (
        <label className="mt-2 inline-flex items-center gap-2 text-sm text-slate-500">
          <input type="checkbox" checked={picked.length === orders.length} onChange={(e) => setPicked(e.target.checked ? all : [])} className="size-4 accent-primary" />
          Chọn tất cả trang này
        </label>
      )}
      <Pager meta={meta} />
    </>
  )
}

OrdersIndex.layout = [AdminLayout]
