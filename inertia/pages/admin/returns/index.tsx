import { useState } from 'react'
import { router } from '@inertiajs/react'
import { ClipboardCheck, Save, X } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Badge, DateText, MoneyInput, PageHeader, Pager, SearchForm, SelectFilter } from '~/components/admin/ui'

const RETURN_STATUS: Record<string, string> = { pending: 'Chờ xử lý', approved: 'Chấp nhận', rejected: 'Từ chối', refunded: 'Đã hoàn tiền' }

type Meta = { currentPage: number; lastPage: number; total: number }

export default function ReturnsIndex({ returns, meta, filters }: { returns: { id: number; orderCode: string; reason: string; description: string | null; status: string; refundAmount: number | null; images: string[]; createdAt: string }[]; meta: Meta; filters: { status: string } }) {
  return (
    <>
      <PageHeader title="Đổi trả" />
      <div className="mb-4">
        <SearchForm extra={<SelectFilter name="status" value={filters.status} options={[{ value: '', label: 'Tất cả' }, ...Object.entries(RETURN_STATUS).map(([value, label]) => ({ value, label }))]} />} />
      </div>
      <div className="space-y-3">
        {returns.length === 0 && <p className="card px-4 py-10 text-center text-sm text-slate-400">Chưa có yêu cầu đổi trả</p>}
        {returns.map((r) => (
          <ReturnCard key={r.id} item={r} />
        ))}
      </div>
      <Pager meta={meta} />
    </>
  )
}
ReturnsIndex.layout = [AdminLayout]

function ReturnCard({ item }: { item: { id: number; orderCode: string; reason: string; description: string | null; status: string; refundAmount: number | null; images: string[]; createdAt: string } }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="card p-4 text-sm">
      <div className="flex flex-wrap items-center gap-2">
        <a href={`/admin/orders/${item.orderCode}`} className="font-mono font-bold text-primary hover:underline">
          {item.orderCode}
        </a>
        <span className="font-medium">{item.reason}</span>
        <Badge status={item.status} label={RETURN_STATUS[item.status] ?? item.status} />
        <span className="ml-auto text-xs text-slate-400">
          <DateText iso={item.createdAt} />
        </span>
      </div>
      {item.description && <p className="mt-2 text-slate-600">{item.description}</p>}
      {item.images.length > 0 && (
        <div className="mt-2 flex gap-2">
          {item.images.map((src) => (
            <a key={src} href={src} target="_blank">
              <img src={src} alt="" className="h-16 w-16 rounded-lg object-cover" />
            </a>
          ))}
        </div>
      )}
      <button type="button" onClick={() => setOpen(!open)} className="btn-outline btn-sm mt-3">
        {open ? <X size={15} /> : <ClipboardCheck size={15} />} {open ? 'Đóng' : 'Xử lý'}
      </button>
      {open && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            router.put(`/admin/returns/${item.id}`, Object.fromEntries(new FormData(e.currentTarget)), { preserveScroll: true })
          }}
          className="mt-3 grid gap-3 sm:grid-cols-2"
        >
          <SelectFilter name="status" value={item.status} options={Object.entries(RETURN_STATUS).map(([value, label]) => ({ value, label }))} />
          <MoneyInput name="refundAmount" defaultValue={item.refundAmount ?? ''} placeholder="Số tiền hoàn (đ)" className="h-10" />
          <textarea name="adminNote" rows={2} placeholder="Ghi chú nội bộ" className="input sm:col-span-2" />
          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input type="checkbox" name="restock" value="1" className="size-4 accent-primary" /> Hoàn hàng về kho (khi chấp nhận)
          </label>
          <button type="submit" className="btn-primary btn-sm w-fit">
            <Save size={15} /> Lưu
          </button>
        </form>
      )}
    </div>
  )
}
