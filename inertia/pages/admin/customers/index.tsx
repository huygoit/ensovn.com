import { Link } from '@inertiajs/react'
import AdminLayout from '~/layouts/admin'
import { Badge, DateText, EmptyRow, Money, PageHeader, Pager, SearchForm, Table, Td } from '~/components/admin/ui'

type Row = { id: number; fullName: string | null; email: string; phone: string | null; isBlocked: boolean; orders: number; spent: number; createdAt: string }

export default function CustomersIndex({ customers, meta }: { customers: Row[]; meta: { currentPage: number; lastPage: number; total: number } }) {
  return (
    <>
      <PageHeader title="Khách hàng" subtitle={`${meta.total} khách`} />
      <div className="mb-4">
        <SearchForm placeholder="Tên, email, số điện thoại..." />
      </div>
      <Table head={['Khách hàng', 'Điện thoại', 'Đơn', 'Đã chi', 'Trạng thái', 'Ngày tham gia']}>
        {customers.length === 0 && <EmptyRow cols={6} />}
        {customers.map((c) => (
          <tr key={c.id}>
            <Td>
              <Link href={`/admin/customers/${c.id}`} className="font-semibold text-ink hover:text-primary">
                {c.fullName || '—'}
              </Link>
              <span className="block text-xs text-slate-400">{c.email}</span>
            </Td>
            <Td>{c.phone ?? '—'}</Td>
            <Td>{c.orders}</Td>
            <Td>
              <Money value={c.spent} />
            </Td>
            <Td>
              <Badge status={c.isBlocked ? 'rejected' : 'active'} label={c.isBlocked ? 'Đã chặn' : 'Bình thường'} />
            </Td>
            <Td>
              <DateText iso={c.createdAt} />
            </Td>
          </tr>
        ))}
      </Table>
      <Pager meta={meta} />
    </>
  )
}

CustomersIndex.layout = [AdminLayout]
