import { useRef, useState } from 'react'
import { router } from '@inertiajs/react'
import { Copy, Download, Plus, Trash2, Upload } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Card, CheckInput, DeleteButton, FieldError, LangTabs, MoneyInput, PageHeader, ResourceForm, SelectInput, TextArea, TextInput } from '~/components/admin/ui'

type Lang = { vi: string; en: string }
type Variant = { id?: number; sku: string; label: Lang; price: number; compareAtPrice: number | null; stock: number; weightGrams: number; lowStockThreshold: number; isActive: boolean; isDefault: boolean }
type Product = {
  id: number
  type: string
  categoryId: number | null
  isActive: boolean
  isFeatured: boolean
  dryIntervalDays: number | null
  lifetimeDays: number | null
  sortOrder: number
  name: Lang
  slug: Lang
  shortDescription: Lang | null
  description: Lang | null
  usageGuide: Lang | null
  metaTitle: Lang | null
  metaDescription: Lang | null
  specs: { label: Lang; value: Lang }[]
  variants: Variant[]
  bundleItems: { variantId: number; quantity: number }[]
  images: { id: number; url: string | null; sortOrder: number }[]
  qr: string
}
type Props = {
  product: Product | null
  categories: { id: number; name: string }[]
  componentVariants: { id: number; name: string }[]
  sourceProducts: { id: number; name: string }[]
}

const blankVariant = (): Variant => ({ sku: '', label: { vi: '', en: '' }, price: 0, compareAtPrice: null, stock: 0, weightGrams: 0, lowStockThreshold: 5, isActive: true, isDefault: false })

export default function ProductForm(props: Props) {
  // Tạo mới và sửa dùng chung trang, cần gắn key để form nhận lại dữ liệu sau khi nhân bản
  return <ProductFormEditor key={props.product?.id ?? 'create'} {...props} />
}

function ProductFormEditor({ product, categories, componentVariants, sourceProducts }: Props) {
  const [variants, setVariants] = useState<Variant[]>(product?.variants.length ? product.variants : [{ ...blankVariant(), isDefault: true }])
  const [specs, setSpecs] = useState(product?.specs.length ? product.specs : [])
  const [bundle, setBundle] = useState(product?.bundleItems ?? [])
  const [sourceId, setSourceId] = useState(sourceProducts[0]?.id ?? 0)
  const action = product ? `/admin/products/${product.id}` : '/admin/products'

  const cloneFrom = (id: number) => {
    if (!id || !window.confirm('Nhân bản sản phẩm này? Bản sao sẽ ẩn, tồn kho 0.')) return
    router.post(`/admin/products/${id}/clone`)
  }

  return (
    <>
      <PageHeader
        title={product ? product.name.vi : 'Thêm sản phẩm'}
        subtitle={product ? `/${product.slug.vi}` : undefined}
        action={
          product ? (
            <button type="button" onClick={() => cloneFrom(product.id)} className="btn-outline btn-sm">
              <Copy size={15} /> Nhân bản
            </button>
          ) : undefined
        }
      />
      {!product && sourceProducts.length > 0 && (
        <Card className="mb-5">
          <h2 className="mb-1 font-bold">Nhân bản từ sản phẩm nguồn</h2>
          <p className="mb-4 text-[13px] text-slate-500">Sao chép nội dung, quy cách, combo và ảnh. Bản sao đang ẩn, tồn kho bằng 0, SKU và đường dẫn được tạo mới.</p>
          <div className="flex flex-wrap items-end gap-3">
            <div className="min-w-[16rem] flex-1">
              <label className="label" htmlFor="sourceProduct">
                Sản phẩm nguồn
              </label>
              <select id="sourceProduct" className="input" value={sourceId} onChange={(e) => setSourceId(Number(e.target.value))}>
                {sourceProducts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <button type="button" onClick={() => cloneFrom(sourceId)} className="btn-outline">
              <Copy size={16} /> Nhân bản
            </button>
          </div>
        </Card>
      )}
      <ResourceForm action={action} method={product ? 'put' : 'post'} destroy={product ? `/admin/products/${product.id}` : undefined} back="/admin/products" stickyActions>
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <Card>
              <LangTabs>
                {(l) => (
                  <div className="space-y-4">
                    <TextInput label="Tên sản phẩm" name={`name_${l}`} defaultValue={product?.name[l]} required={l === 'vi'} />
                    <TextInput label="Đường dẫn (slug)" name={`slug_${l}`} defaultValue={product?.slug[l]} hint="Để trống sẽ tự tạo từ tên" />
                    <TextArea label="Mô tả ngắn (Markdown)" name={`shortDescription_${l}`} defaultValue={product?.shortDescription?.[l]} rows={3} />
                    <TextArea label="Mô tả chi tiết (Markdown)" name={`description_${l}`} defaultValue={product?.description?.[l]} rows={8} />
                    <TextArea label="Hướng dẫn sử dụng (Markdown)" name={`usageGuide_${l}`} defaultValue={product?.usageGuide?.[l]} rows={6} />
                    <TextInput label="Tiêu đề SEO" name={`metaTitle_${l}`} defaultValue={product?.metaTitle?.[l]} />
                    <TextArea label="Mô tả SEO" name={`metaDescription_${l}`} defaultValue={product?.metaDescription?.[l]} rows={2} />
                  </div>
                )}
              </LangTabs>
            </Card>

            <Card>
              <h2 className="mb-4 font-bold">Quy cách bán</h2>
              <div className="space-y-4">
                {variants.map((v, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 p-4">
                    {v.id && <input type="hidden" name={`variants[${i}][id]`} value={v.id} />}
                    <div className="grid gap-3 sm:grid-cols-2">
                      <TextInput label="SKU" name={`variants[${i}][sku]`} defaultValue={v.sku} required />
                      <TextInput label="Tên quy cách (VI)" name={`variants[${i}][label_vi]`} defaultValue={v.label.vi} required />
                      <TextInput label="Tên quy cách (EN)" name={`variants[${i}][label_en]`} defaultValue={v.label.en} />
                      <MoneyInput label="Giá bán (đ)" name={`variants[${i}][price]`} defaultValue={v.price} required />
                      <MoneyInput label="Giá gốc (đ)" name={`variants[${i}][compareAtPrice]`} defaultValue={v.compareAtPrice ?? ''} hint="Để trống nếu không giảm giá" />
                      <TextInput label="Khối lượng (gram)" name={`variants[${i}][weightGrams]`} type="number" defaultValue={v.weightGrams} />
                      <TextInput label="Ngưỡng cảnh báo tồn kho" name={`variants[${i}][lowStockThreshold]`} type="number" defaultValue={v.lowStockThreshold} />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-4">
                      {v.id !== undefined && <span className="text-sm text-slate-500">Tồn kho: <b className={v.stock === 0 ? 'text-sale' : 'text-ink'}>{v.stock}</b> (chỉnh ở mục Tồn kho)</span>}
                      <CheckInput label="Đang bán" name={`variants[${i}][isActive]`} checked={v.isActive} />
                      <CheckInput label="Quy cách mặc định" name={`variants[${i}][isDefault]`} checked={v.isDefault} />
                      {variants.length > 1 && (
                        <button type="button" onClick={() => setVariants(variants.filter((_, j) => j !== i))} className="ml-auto inline-flex items-center gap-1 text-sm text-sale hover:underline">
                          <Trash2 size={14} /> Bỏ quy cách này
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => setVariants([...variants, blankVariant()])} className="btn-outline btn-sm mt-4">
                <Plus size={15} /> Thêm quy cách
              </button>
            </Card>

            <Card>
              <h2 className="mb-4 font-bold">Thông số kỹ thuật</h2>
              {specs.map((s, i) => (
                <div key={i} className="mb-3 grid gap-3 sm:grid-cols-2">
                  <TextInput label="Tên thông số (VI)" name={`specs[${i}][label_vi]`} defaultValue={s.label.vi} />
                  <TextInput label="Tên thông số (EN)" name={`specs[${i}][label_en]`} defaultValue={s.label.en} />
                  <TextInput label="Giá trị (VI)" name={`specs[${i}][value_vi]`} defaultValue={s.value.vi} />
                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <TextInput label="Giá trị (EN)" name={`specs[${i}][value_en]`} defaultValue={s.value.en} />
                    </div>
                    <button type="button" onClick={() => setSpecs(specs.filter((_, j) => j !== i))} className="mb-0.5 rounded-lg p-2 text-slate-400 hover:text-sale" aria-label="Xoá thông số">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              <button type="button" onClick={() => setSpecs([...specs, { label: { vi: '', en: '' }, value: { vi: '', en: '' } }])} className="btn-outline btn-sm">
                <Plus size={15} /> Thêm thông số
              </button>
            </Card>

            <BundleEditor items={bundle} setItems={setBundle} options={componentVariants} />
          </div>

          <div className="space-y-5">
            <Card className="space-y-4">
              <SelectInput label="Loại" name="type" value={product?.type ?? 'single'} options={[{ value: 'single', label: 'Sản phẩm lẻ' }, { value: 'bundle', label: 'Combo' }]} />
              <SelectInput
                label="Danh mục"
                name="categoryId"
                value={product?.categoryId ?? ''}
                options={[{ value: '', label: '— Không chọn —' }, ...categories.map((c) => ({ value: c.id, label: c.name }))]}
              />
              <TextInput label="Thứ tự hiển thị" name="sortOrder" type="number" defaultValue={product?.sortOrder ?? 0} />
              <TextInput label="Chu kỳ làm khô (ngày)" name="dryIntervalDays" type="number" defaultValue={product?.dryIntervalDays ?? ''} hint="Dùng cho email nhắc làm khô hạt" />
              <TextInput label="Tuổi thọ (ngày)" name="lifetimeDays" type="number" defaultValue={product?.lifetimeDays ?? ''} hint="Nhắc thay hạt trước 7 ngày" />
              <CheckInput label="Đang bán" name="isActive" checked={product?.isActive ?? true} />
              <CheckInput label="Sản phẩm nổi bật" name="isFeatured" checked={product?.isFeatured ?? false} />
            </Card>

            {product && <Images product={product} />}
            {product && (
              <Card>
                <h2 className="mb-3 font-bold">Mã QR trang sản phẩm</h2>
                <img src={product.qr} alt="Mã QR" className="mx-auto size-44" />
                <a href={product.qr} download={`qr-${product.slug.vi}.png`} className="mt-2 flex items-center justify-center gap-1 text-sm font-medium text-primary hover:underline">
                  <Download size={14} /> Tải ảnh QR
                </a>
              </Card>
            )}
          </div>
        </div>
      </ResourceForm>
    </>
  )
}

function BundleEditor({ items, setItems, options }: { items: { variantId: number; quantity: number }[]; setItems: (v: { variantId: number; quantity: number }[]) => void; options: { id: number; name: string }[] }) {
  return (
    <Card>
      <h2 className="mb-1 font-bold">Thành phần combo</h2>
      <p className="mb-4 text-[13px] text-slate-500">Chỉ áp dụng khi loại sản phẩm là Combo. Tồn kho combo tính theo thành phần.</p>
      {items.map((item, i) => (
        <div key={i} className="mb-3 flex items-end gap-2">
          <div className="flex-1">
            <SelectInput label="Sản phẩm thành phần" name={`bundleItems[${i}][variantId]`} value={item.variantId} options={options.map((o) => ({ value: o.id, label: o.name }))} />
          </div>
          <div className="w-24">
            <TextInput label="Số lượng" name={`bundleItems[${i}][quantity]`} type="number" defaultValue={item.quantity} />
          </div>
          <button type="button" onClick={() => setItems(items.filter((_, j) => j !== i))} className="mb-0.5 rounded-lg p-2 text-slate-400 hover:text-sale" aria-label="Bỏ thành phần">
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <button type="button" onClick={() => setItems([...items, { variantId: options[0]?.id ?? 0, quantity: 1 }])} className="btn-outline btn-sm">
        <Plus size={15} /> Thêm thành phần
      </button>
    </Card>
  )
}

function Images({ product }: { product: Product }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const upload = () => {
    const file = inputRef.current?.files?.[0]
    if (!file) {
      setError('Chọn ảnh trước khi tải lên')
      return
    }
    setError('')
    const data = new FormData()
    data.append('image', file)
    setUploading(true)
    // Giữ nguyên vị trí trang, tránh nhảy lên đầu sau khi tải ảnh
    router.post(`/admin/products/${product.id}/images`, data, {
      forceFormData: true,
      preserveScroll: true,
      onSuccess: () => {
        if (inputRef.current) inputRef.current.value = ''
      },
      onFinish: () => setUploading(false),
    })
  }

  return (
    <Card>
      <h2 className="mb-3 font-bold">Ảnh sản phẩm</h2>
      <div className="mb-3 grid grid-cols-3 gap-2">
        {product.images.map((image) => (
          <div key={image.id} className="group relative">
            <img src={image.url ?? ''} alt="" className="aspect-square w-full rounded-xl object-cover" />
            <div className="absolute top-1 right-1">
              <DeleteButton href={`/admin/products/${product.id}/images/${image.id}`} confirm="Xoá ảnh này?" className="bg-white/90" />
            </div>
          </div>
        ))}
      </div>
      {/* Không đặt name để form Lưu sản phẩm không gửi kèm file ảnh */}
      <label className="label" htmlFor="product-image">
        Thêm ảnh
      </label>
      <input
        ref={inputRef}
        id="product-image"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="block text-sm text-slate-500 file:mr-3 file:rounded-full file:border-0 file:bg-primary-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary"
      />
      <p className="mt-1 text-[13px] text-slate-500">Ảnh tự chuyển sang WebP, tối đa 8MB</p>
      {error && <p className="field-error">{error}</p>}
      <FieldError name="image" />
      <button type="button" disabled={uploading} onClick={upload} className="btn-outline btn-sm mt-3">
        <Upload size={15} /> {uploading ? 'Đang tải...' : 'Tải lên'}
      </button>
    </Card>
  )
}

ProductForm.layout = [AdminLayout]
