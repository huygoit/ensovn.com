import { Link } from '@inertiajs/react'
import AdminLayout from '~/layouts/admin'
import { Badge, EditLink, EmptyRow, Money, NewButton, PageHeader, Pager, SearchForm, Table, Td } from '~/components/admin/ui'

type Row = { id: number; name: string; slug: string; type: string; isActive: boolean; category: string | null; price: number; stock: number | null; soldCount: number }

export default function ProductsIndex({ products, meta }: { products: Row[]; meta: { currentPage: number; lastPage: number; total: number } }) {
  return (
    <>
      <PageHeader title="Sản phẩm" subtitle={`${meta.total} sản phẩm`} action={<NewButton href="/admin/products/create" />} />
      <div className="mb-4">
        <SearchForm placeholder="Tên sản phẩm..." />
      </div>
      <Table head={['Sản phẩm', 'Danh mục', 'Giá', 'Tồn kho', 'Đã bán', 'Trạng thái', '']}>
        {products.length === 0 && <EmptyRow cols={7} />}
        {products.map((p) => (
          <tr key={p.id}>
            <Td>
              <Link href={`/admin/products/${p.id}/edit`} className="font-semibold text-ink hover:text-primary">
                {p.name}
              </Link>
              <span className="block text-xs text-slate-400">
                {p.type === 'bundle' ? 'Combo' : 'Sản phẩm lẻ'} · /{p.slug}
              </span>
            </Td>
            <Td>{p.category ?? '—'}</Td>
            <Td>
              <Money value={p.price} />
            </Td>
            <Td className={p.stock === 0 ? 'font-bold text-sale' : ''}>{p.stock ?? '—'}</Td>
            <Td>{p.soldCount}</Td>
            <Td>
              <Badge status={p.isActive ? 'active' : 'inactive'} label={p.isActive ? 'Đang bán' : 'Ẩn'} />
            </Td>
            <Td>
              <EditLink href={`/admin/products/${p.id}/edit`} />
            </Td>
          </tr>
        ))}
      </Table>
      <Pager meta={meta} />
    </>
  )
}

ProductsIndex.layout = [AdminLayout]
