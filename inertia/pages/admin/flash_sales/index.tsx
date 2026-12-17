import AdminLayout from '~/layouts/admin'
import { Badge, DateText, DeleteButton, EditLink, EmptyRow, NewButton, PageHeader, RowActions, Table, Td } from '~/components/admin/ui'

type Row = { id: number; name: string; startsAt: string; endsAt: string; isActive: boolean; items: number }

export default function FlashSalesIndex({ sales }: { sales: Row[] }) {
  return (
    <>
      <PageHeader title="Flash sale" action={<NewButton href="/admin/flash-sales/create" />} />
      <Table head={['Chương trình', 'Bắt đầu', 'Kết thúc', 'Sản phẩm', 'Trạng thái', '']}>
        {sales.length === 0 && <EmptyRow cols={6} />}
        {sales.map((s) => (
          <tr key={s.id}>
            <Td className="font-semibold">{s.name}</Td>
            <Td>
              <DateText iso={s.startsAt} />
            </Td>
            <Td>
              <DateText iso={s.endsAt} />
            </Td>
            <Td>{s.items}</Td>
            <Td>
              <Badge status={s.isActive ? 'active' : 'inactive'} label={s.isActive ? 'Đang chạy' : 'Đã tắt'} />
            </Td>
            <Td>
              <RowActions>
                <EditLink href={`/admin/flash-sales/${s.id}/edit`} />
                {s.isActive && <DeleteButton href={`/admin/flash-sales/${s.id}`} label="Tắt" confirm="Tắt flash sale này?" />}
              </RowActions>
            </Td>
          </tr>
        ))}
      </Table>
    </>
  )
}

FlashSalesIndex.layout = [AdminLayout]
