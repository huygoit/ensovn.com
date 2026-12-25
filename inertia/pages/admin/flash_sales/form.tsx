import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Card, CheckInput, LangTabs, MoneyInput, PageHeader, ResourceForm, TextInput } from '~/components/admin/ui'
import { formatPrice } from '~/lib/format'

type Lang = { vi: string; en: string }
type Item = { variantId: number; salePrice: number; quantityLimit: number; perOrderLimit: number; soldCount?: number }
type Variant = { id: number; name: string; price: number }
type Sale = { id: number; name: Lang; startsAt: string; endsAt: string; isActive: boolean; items: Item[] }

export default function FlashSaleForm({ sale, variants }: { sale: Sale | null; variants: Variant[] }) {
  const [items, setItems] = useState<Item[]>(sale?.items ?? [])
  const action = sale ? `/admin/flash-sales/${sale.id}` : '/admin/flash-sales'
  const unused = variants.filter((v) => !items.some((i) => i.variantId === v.id))

  return (
    <>
      <PageHeader title={sale ? sale.name.vi : 'Tạo flash sale'} />
      <div className="max-w-3xl">
        <ResourceForm action={action} method={sale ? 'put' : 'post'} back="/admin/flash-sales">
          <Card className="space-y-4">
            <LangTabs>
              {(l) => <TextInput label="Tên chương trình" name={`name_${l}`} defaultValue={sale?.name[l]} required={l === 'vi'} />}
            </LangTabs>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Bắt đầu" name="startsAt" type="datetime-local" defaultValue={sale?.startsAt} required />
              <TextInput label="Kết thúc" name="endsAt" type="datetime-local" defaultValue={sale?.endsAt} required />
            </div>
            <CheckInput label="Đang hoạt động" name="isActive" checked={sale?.isActive ?? true} />
          </Card>

          <Card>
            <h2 className="mb-4 font-bold">Sản phẩm giảm giá</h2>
            <div className="space-y-3">
              {items.map((item, i) => {
                const variant = variants.find((v) => v.id === item.variantId)
                return (
                  <div key={item.variantId} className="grid items-end gap-3 rounded-xl border border-slate-200 p-3 sm:grid-cols-[1fr_repeat(3,8rem)_auto]">
                    <input type="hidden" name={`items[${i}][variantId]`} value={item.variantId} />
                    <div className="text-sm">
                      <p className="font-semibold">{variant?.name}</p>
                      <p className="text-xs text-slate-400">
                        Giá gốc {variant ? formatPrice(variant.price) : ''}
                        {item.soldCount ? ` · Đã bán ${item.soldCount}` : ''}
                      </p>
                    </div>
                    <MoneyInput label="Giá sale (đ)" name={`items[${i}][salePrice]`} defaultValue={item.salePrice} required />
                    <TextInput label="Suất bán" name={`items[${i}][quantityLimit]`} type="number" defaultValue={item.quantityLimit} required />
                    <TextInput label="Tối đa/đơn" name={`items[${i}][perOrderLimit]`} type="number" defaultValue={item.perOrderLimit} required />
                    <button type="button" onClick={() => setItems(items.filter((_, j) => j !== i))} className="mb-0.5 rounded-lg p-2 text-slate-400 hover:text-sale" aria-label="Bỏ sản phẩm">
                      <Trash2 size={16} />
                    </button>
                  </div>
                )
              })}
            </div>
            {unused.length > 0 && (
              <select
                className="input mt-4"
                value=""
                onChange={(e) => {
                  const variant = variants.find((v) => v.id === Number(e.target.value))
                  if (variant) setItems([...items, { variantId: variant.id, salePrice: Math.round(variant.price * 0.8), quantityLimit: 20, perOrderLimit: 2 }])
                }}
                aria-label="Thêm sản phẩm"
              >
                <option value="">+ Thêm sản phẩm...</option>
                {unused.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} · {formatPrice(v.price)}
                  </option>
                ))}
              </select>
            )}
            {items.length === 0 && <p className="mt-2 text-sm text-slate-400">Chọn ít nhất một sản phẩm.</p>}
          </Card>
        </ResourceForm>
      </div>
    </>
  )
}

FlashSaleForm.layout = [AdminLayout]
