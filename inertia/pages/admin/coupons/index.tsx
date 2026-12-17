import AdminLayout from '~/layouts/admin'
import { Badge, DateText, DeleteButton, EditLink, EmptyRow, Money, NewButton, PageHeader, Pager, RowActions, Table, Td } from '~/components/admin/ui'

const TYPE: Record<string, string> = { percent: 'Phần trăm', fixed: 'Số tiền', free_shipping: 'Miễn phí vận chuyển' }
type Row = { id: number; code: string; type: string; value: number; description: string; usedCount: number; usageLimit: number | null; isActive: boolean; isPublic: boolean; endsAt: string | null }

export default function CouponsIndex({ coupons, meta }: { coupons: Row[]; meta: { currentPage: number; lastPage: number; total: number } }) {
  return (
    <>
      <PageHeader title="Mã giảm giá" action={<NewButton href="/admin/coupons/create" />} />
      <Table head={['Mã', 'Loại', 'Giá trị', 'Đã dùng', 'Hết hạn', 'Trạng thái', '']}>
        {coupons.length === 0 && <EmptyRow cols={7} />}
        {coupons.map((c) => (
          <tr key={c.id}>
            <Td>
              <span className="font-mono font-bold">{c.code}</span>
              {c.isPublic && <span className="badge ml-2 bg-primary-50 text-primary">Công khai</span>}
              {c.description && <span className="block text-xs text-slate-400">{c.description}</span>}
            </Td>
            <Td>{TYPE[c.type]}</Td>
            <Td>{c.type === 'percent' ? `${c.value}%` : c.type === 'fixed' ? <Money value={c.value} /> : '—'}</Td>
            <Td>
              {c.usedCount}
              {c.usageLimit ? `/${c.usageLimit}` : ''}
            </Td>
            <Td>
              <DateText iso={c.endsAt} />
            </Td>
            <Td>
              <Badge status={c.isActive ? 'active' : 'inactive'} label={c.isActive ? 'Đang chạy' : 'Đã tắt'} />
            </Td>
            <Td>
              <RowActions>
                <EditLink href={`/admin/coupons/${c.id}/edit`} />
                {c.isActive && <DeleteButton href={`/admin/coupons/${c.id}`} label="Tắt" confirm="Tắt mã giảm giá này?" />}
              </RowActions>
            </Td>
          </tr>
        ))}
      </Table>
      <Pager meta={meta} />
    </>
  )
}

CouponsIndex.layout = [AdminLayout]
