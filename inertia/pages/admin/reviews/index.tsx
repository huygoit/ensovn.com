import { useForm } from '@inertiajs/react'
import { Check, EyeOff, X } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Badge, DateText, DeleteButton, EmptyRow, PageHeader, Pager, RowActions, SearchForm, SelectFilter, Table, Td } from '~/components/admin/ui'
import { Stars } from '~/components/ui'

const STATUS: Record<string, string> = { pending: 'Chờ duyệt', approved: 'Đã duyệt', rejected: 'Từ chối', hidden: 'Đã ẩn' }
const ACTION_ICON = { approved: Check, rejected: X, hidden: EyeOff }
type Row = { id: number; authorName: string; rating: number; content: string | null; status: string; isVerified: boolean; product: string; createdAt: string }

export default function ReviewsIndex({ reviews, meta, filters }: { reviews: Row[]; meta: { currentPage: number; lastPage: number; total: number }; filters: { status: string } }) {
  return (
    <>
      <PageHeader title="Đánh giá" subtitle={`${meta.total} đánh giá`} />
      <div className="mb-4">
        <SearchForm extra={<SelectFilter name="status" value={filters.status} options={[{ value: '', label: 'Tất cả' }, ...Object.entries(STATUS).map(([value, label]) => ({ value, label }))]} />} />
      </div>
      <Table head={['Đánh giá', 'Sản phẩm', 'Trạng thái', '']}>
        {reviews.length === 0 && <EmptyRow cols={4} />}
        {reviews.map((r) => (
          <tr key={r.id}>
            <Td>
              <span className="flex items-center gap-2">
                <Stars value={r.rating} />
                <span className="font-semibold">{r.authorName}</span>
                {r.isVerified && <span className="badge bg-accent-50 text-accent-dark">Đã mua</span>}
              </span>
              <p className="mt-1 max-w-md text-slate-600">{r.content || <span className="text-slate-400">Không có nội dung</span>}</p>
              <span className="text-xs text-slate-400">
                <DateText iso={r.createdAt} />
              </span>
            </Td>
            <Td>{r.product}</Td>
            <Td>
              <Badge status={r.status} label={STATUS[r.status] ?? r.status} />
            </Td>
            <Td>
              <ReviewActions id={r.id} />
            </Td>
          </tr>
        ))}
      </Table>
      <Pager meta={meta} />
    </>
  )
}

function ReviewActions({ id }: { id: number }) {
  const form = useForm({ status: 'approved', adminReply: '' })
  return (
    <RowActions>
      {(['approved', 'rejected', 'hidden'] as const).map((s) => {
        const Icon = ACTION_ICON[s]
        return (
          <button
            key={s}
            type="button"
            onClick={() => {
              form.transform((d) => ({ ...d, status: s }))
              form.put(`/admin/reviews/${id}`, { preserveScroll: true })
            }}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100"
          >
            <Icon size={13} /> {STATUS[s]}
          </button>
        )
      })}
      <DeleteButton href={`/admin/reviews/${id}`} />
    </RowActions>
  )
}

ReviewsIndex.layout = [AdminLayout]
