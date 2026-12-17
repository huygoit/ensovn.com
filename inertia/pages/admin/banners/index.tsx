import AdminLayout from '~/layouts/admin'
import { Badge, DateText, DeleteButton, EditLink, EmptyRow, NewButton, PageHeader, RowActions, Table, Td } from '~/components/admin/ui'

type Row = { id: number; title: string; image: string | null; sortOrder: number; isActive: boolean; endsAt: string | null }

export default function BannersIndex({ banners }: { banners: Row[] }) {
  return (
    <>
      <PageHeader title="Banner" action={<NewButton href="/admin/banners/create" />} />
      <Table head={['Banner', 'Thứ tự', 'Hết hạn', 'Trạng thái', '']}>
        {banners.length === 0 && <EmptyRow cols={5} />}
        {banners.map((b) => (
          <tr key={b.id}>
            <Td>
              <span className="flex items-center gap-3">
                {b.image ? <img src={b.image} alt="" className="h-12 w-20 rounded-lg object-cover" /> : <span className="flex h-12 w-20 items-center justify-center rounded-lg bg-primary-50 text-xs text-primary">Nền màu</span>}
                <span className="font-semibold">{b.title}</span>
              </span>
            </Td>
            <Td>{b.sortOrder}</Td>
            <Td>
              <DateText iso={b.endsAt} />
            </Td>
            <Td>
              <Badge status={b.isActive ? 'active' : 'inactive'} label={b.isActive ? 'Hiện' : 'Ẩn'} />
            </Td>
            <Td>
              <RowActions>
                <EditLink href={`/admin/banners/${b.id}/edit`} />
                <DeleteButton href={`/admin/banners/${b.id}`} />
              </RowActions>
            </Td>
          </tr>
        ))}
      </Table>
    </>
  )
}

BannersIndex.layout = [AdminLayout]
