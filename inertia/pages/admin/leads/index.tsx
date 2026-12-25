import AdminLayout from '~/layouts/admin'
import { Badge, DateText, PageHeader, Pager, SearchForm, SelectFilter } from '~/components/admin/ui'

import { router } from '@inertiajs/react'
import { Ban, Check, Phone, Sparkles } from 'lucide-react'

const LEAD_STATUS: Record<string, string> = { new: 'Mới', contacted: 'Đã liên hệ', done: 'Hoàn tất', spam: 'Spam' }
const LEAD_ICON = { new: Sparkles, contacted: Phone, done: Check, spam: Ban }

type Meta = { currentPage: number; lastPage: number; total: number }

export default function LeadsIndex({ leads, meta, filters }: { leads: { id: number; type: string; name: string; phone: string; email: string | null; company: string | null; message: string | null; status: string; createdAt: string }[]; meta: Meta; filters: { status: string } }) {
  return (
    <>
      <PageHeader title="Khách tiềm năng" subtitle="Đăng ký đại lý và giải pháp doanh nghiệp" />
      <div className="mb-4">
        <SearchForm extra={<SelectFilter name="status" value={filters.status} options={[{ value: '', label: 'Tất cả' }, ...Object.entries(LEAD_STATUS).map(([value, label]) => ({ value, label }))]} />} />
      </div>
      <div className="space-y-3">
        {leads.length === 0 && <p className="card px-4 py-10 text-center text-sm text-slate-400">Chưa có liên hệ nào</p>}
        {leads.map((l) => (
          <div key={l.id} className="card p-4">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold">{l.name}</span>
              <span className="badge bg-slate-100 text-slate-600">{l.type === 'dealer' ? 'Đại lý' : 'Doanh nghiệp'}</span>
              <Badge status={l.status} label={LEAD_STATUS[l.status] ?? l.status} />
              <span className="ml-auto text-xs text-slate-400">
                <DateText iso={l.createdAt} />
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {l.phone} {l.email && `· ${l.email}`} {l.company && `· ${l.company}`}
            </p>
            {l.message && <p className="mt-2 text-sm">{l.message}</p>}
            <div className="mt-3 flex gap-1">
              {Object.entries(LEAD_STATUS).map(([value, label]) => {
                const Icon = LEAD_ICON[value as keyof typeof LEAD_ICON]
                return (
                  <button key={value} type="button" onClick={() => router.put(`/admin/leads/${l.id}`, { status: value }, { preserveScroll: true })} className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${l.status === value ? 'bg-primary text-white' : 'bg-mist text-slate-600 hover:bg-primary-50'}`}>
                    <Icon size={12} /> {label}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      <Pager meta={meta} />
    </>
  )
}
LeadsIndex.layout = [AdminLayout]
