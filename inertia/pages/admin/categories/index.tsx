import AdminLayout from '~/layouts/admin'
import { Badge, DeleteButton, EditLink, EmptyRow, NewButton, PageHeader, RowActions, Table, Td } from '~/components/admin/ui'
import { CategoryIcon } from '~/components/ui'

type Row = { id: number; name: string; slug: string; icon: string; isActive: boolean; sortOrder: number; products: number }

export default function CategoriesIndex({ categories }: { categories: Row[] }) {
  return (
    <>
      <PageHeader title="Danh mục" action={<NewButton href="/admin/categories/create" />} />
      <Table head={['Danh mục', 'Đường dẫn', 'Sản phẩm', 'Thứ tự', 'Trạng thái', '']}>
        {categories.length === 0 && <EmptyRow cols={6} />}
        {categories.map((c) => (
          <tr key={c.id}>
            <Td>
              <span className="flex items-center gap-2 font-semibold">
                <CategoryIcon name={c.icon} size={18} className="text-primary" /> {c.name}
              </span>
            </Td>
            <Td className="text-slate-500">/{c.slug}</Td>
            <Td>{c.products}</Td>
            <Td>{c.sortOrder}</Td>
            <Td>
              <Badge status={c.isActive ? 'active' : 'inactive'} label={c.isActive ? 'Hiện' : 'Ẩn'} />
            </Td>
            <Td>
              <RowActions>
                <EditLink href={`/admin/categories/${c.id}/edit`} />
                <DeleteButton href={`/admin/categories/${c.id}`} />
              </RowActions>
            </Td>
          </tr>
        ))}
      </Table>
    </>
  )
}

CategoriesIndex.layout = [AdminLayout]
