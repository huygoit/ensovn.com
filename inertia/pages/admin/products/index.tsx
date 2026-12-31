import { Link, router } from '@inertiajs/react'
import { Copy } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Badge, EditLink, EmptyRow, Money, NewButton, PageHeader, Pager, RowActions, SearchForm, SelectFilter, Table, Td } from '~/components/admin/ui'

type Row = { id: number; name: string; slug: string; type: string; isActive: boolean; category: string | null; price: number; stock: number | null; soldCount: number }

export default function ProductsIndex({
  products,
  meta,
  categories,
  filters,
}: {
  products: Row[]
  meta: { currentPage: number; lastPage: number; total: number }
  categories: { id: number; name: string }[]
  filters: { category: string }
}) {
  return (
    <>
      <PageHeader title="Sản phẩm" subtitle={`${meta.total} sản phẩm`} action={<NewButton href="/admin/products/create" />} />
      <div className="mb-4">
        <SearchForm
          placeholder="Tên sản phẩm..."
          extra={<SelectFilter name="category" value={filters.category} options={[{ value: '', label: 'Mọi danh mục' }, ...categories.map((c) => ({ value: String(c.id), label: c.name }))]} />}
        />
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
              <RowActions>
                <button
                  type="button"
                  onClick={() => window.confirm('Nhân bản sản phẩm này? Bản sao sẽ ẩn, tồn kho 0.') && router.post(`/admin/products/${p.id}/clone`)}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-ink"
                >
                  <Copy size={14} /> Nhân bản
                </button>
                <EditLink href={`/admin/products/${p.id}/edit`} />
              </RowActions>
            </Td>
          </tr>
        ))}
      </Table>
      <Pager meta={meta} />
    </>
  )
}

ProductsIndex.layout = [AdminLayout]
