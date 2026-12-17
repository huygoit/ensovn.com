import AdminLayout from '~/layouts/admin'
import { Badge, DeleteButton, EditLink, EmptyRow, NewButton, PageHeader, RowActions, Table, Td } from '~/components/admin/ui'

const PLACE: Record<string, string> = { online: 'Online', store: 'Cửa hàng', garage: 'Gara ô tô' }

export default function RetailersIndex({ retailers }: { retailers: { id: number; name: string; type: string; address: string | null; phone: string | null; isActive: boolean }[] }) {
  return (
    <>
      <PageHeader title="Điểm bán" action={<NewButton href="/admin/retailers/create" />} />
      <Table head={['Tên', 'Loại', 'Địa chỉ', 'Trạng thái', '']}>
        {retailers.length === 0 && <EmptyRow cols={5} />}
        {retailers.map((r) => (
          <tr key={r.id}>
            <Td className="font-semibold">{r.name}</Td>
            <Td>{PLACE[r.type] ?? r.type}</Td>
            <Td>{r.address ?? r.phone ?? '—'}</Td>
            <Td>
              <Badge status={r.isActive ? 'active' : 'inactive'} label={r.isActive ? 'Hiện' : 'Ẩn'} />
            </Td>
            <Td>
              <RowActions>
                <EditLink href={`/admin/retailers/${r.id}/edit`} />
                <DeleteButton href={`/admin/retailers/${r.id}`} />
              </RowActions>
            </Td>
          </tr>
        ))}
      </Table>
    </>
  )
}
RetailersIndex.layout = [AdminLayout]
