import { Fragment, useState } from 'react'
import { router } from '@inertiajs/react'
import { Save, SlidersHorizontal } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { DateText, EmptyRow, PageHeader, Pager, SearchForm, Table, Td, TextInput } from '~/components/admin/ui'

const REASON: Record<string, string> = { order: 'Bán hàng', cancel: 'Huỷ đơn', return: 'Đổi trả', adjust: 'Điều chỉnh' }

type Meta = { currentPage: number; lastPage: number; total: number }

export default function InventoryIndex({ variants, logs, meta }: { variants: { id: number; sku: string; name: string; label: string; stock: number; low: boolean; threshold: number }[]; logs: { id: number; sku: string; name: string; change: number; stockAfter: number; reason: string; note: string | null; createdAt: string }[]; meta: Meta }) {
  const [adjust, setAdjust] = useState<number | null>(null)
  return (
    <>
      <PageHeader title="Tồn kho" />
      <div className="mb-4">
        <SearchForm placeholder="SKU hoặc tên sản phẩm..." />
      </div>
      <Table head={['Sản phẩm', 'SKU', 'Tồn kho', 'Ngưỡng', '']}>
        {variants.map((v) => (
          <Fragment key={v.id}>
            <tr>
              <Td>
                {v.name} <span className="text-slate-400">· {v.label}</span>
              </Td>
              <Td className="font-mono text-xs">{v.sku}</Td>
              <Td className={v.low ? 'font-bold text-sale' : 'font-semibold'}>{v.stock}</Td>
              <Td>{v.threshold}</Td>
              <Td>
                <button type="button" onClick={() => setAdjust(adjust === v.id ? null : v.id)} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                  <SlidersHorizontal size={14} /> Điều chỉnh
                </button>
              </Td>
            </tr>
            {adjust === v.id && (
              <tr>
                <td colSpan={5} className="bg-mist px-4 py-3">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      router.post('/admin/inventory/adjust', Object.fromEntries(new FormData(e.currentTarget)), { preserveScroll: true, onSuccess: () => setAdjust(null) })
                    }}
                    className="flex flex-wrap items-end gap-2"
                  >
                    <input type="hidden" name="variantId" value={v.id} />
                    <div className="w-32">
                      <TextInput label="Số lượng (+/-)" name="change" type="number" required />
                    </div>
                    <div className="w-64">
                      <TextInput label="Lý do" name="note" />
                    </div>
                    <button type="submit" className="btn-primary btn-sm">
                      <Save size={15} /> Lưu
                    </button>
                  </form>
                </td>
              </tr>
            )}
          </Fragment>
        ))}
      </Table>
      <Pager meta={meta} />

      <h2 className="mt-8 mb-3 font-bold">Biến động gần đây</h2>
      <Table head={['Sản phẩm', 'Thay đổi', 'Tồn sau', 'Lý do', 'Ngày']}>
        {logs.length === 0 && <EmptyRow cols={5} />}
        {logs.map((l) => (
          <tr key={l.id}>
            <Td>
              {l.name} <span className="font-mono text-xs text-slate-400">{l.sku}</span>
            </Td>
            <Td className={l.change < 0 ? 'font-bold text-sale' : 'font-bold text-accent-dark'}>
              {l.change > 0 ? `+${l.change}` : l.change}
            </Td>
            <Td>{l.stockAfter}</Td>
            <Td>
              {REASON[l.reason] ?? l.reason}
              {l.note && <span className="block text-xs text-slate-400">{l.note}</span>}
            </Td>
            <Td>
              <DateText iso={l.createdAt} />
            </Td>
          </tr>
        ))}
      </Table>
    </>
  )
}
InventoryIndex.layout = [AdminLayout]
