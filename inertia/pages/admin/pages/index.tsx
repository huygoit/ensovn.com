import AdminLayout from '~/layouts/admin'
import { Badge, DeleteButton, EditLink, NewButton, PageHeader, RowActions, Table, Td } from '~/components/admin/ui'

const TYPE: Record<string, string> = { page: 'Trang', policy: 'Chính sách' }

export default function PagesIndex({ pages }: { pages: { id: number; title: string; slug: string; type: string; showInFooter: boolean; isActive: boolean }[] }) {
  return (
    <>
      <PageHeader title="Trang nội dung" action={<NewButton href="/admin/pages/create" />} />
      <Table head={['Trang', 'Loại', 'Footer', 'Trạng thái', '']}>
        {pages.map((p) => (
          <tr key={p.id}>
            <Td>
              <span className="font-semibold">{p.title}</span>
              <span className="block text-xs text-slate-400">/{p.slug}</span>
            </Td>
            <Td>{TYPE[p.type]}</Td>
            <Td>{p.showInFooter ? 'Có' : '—'}</Td>
            <Td>
              <Badge status={p.isActive ? 'active' : 'inactive'} label={p.isActive ? 'Hiện' : 'Ẩn'} />
            </Td>
            <Td>
              <RowActions>
                <EditLink href={`/admin/pages/${p.id}/edit`} />
                <DeleteButton href={`/admin/pages/${p.id}`} />
              </RowActions>
            </Td>
          </tr>
        ))}
      </Table>
    </>
  )
}
PagesIndex.layout = [AdminLayout]
