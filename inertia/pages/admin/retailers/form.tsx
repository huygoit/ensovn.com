import AdminLayout from '~/layouts/admin'
import { Card, CheckInput, PageHeader, ResourceForm, SelectInput, TextArea, TextInput } from '~/components/admin/ui'

export default function RetailerForm({ retailer, provinces }: { retailer: { id: number; name: string; type: string; address: string | null; phone: string | null; url: string | null; mapUrl: string | null; provinceCode: number | null; isActive: boolean; sortOrder: number } | null; provinces: { code: number; name: string }[] }) {
  const action = retailer ? `/admin/retailers/${retailer.id}` : '/admin/retailers'
  return (
    <>
      <PageHeader title={retailer ? retailer.name : 'Thêm điểm bán'} />
      <div className="max-w-2xl">
        <ResourceForm action={action} method={retailer ? 'put' : 'post'} destroy={retailer ? `/admin/retailers/${retailer.id}` : undefined} back="/admin/retailers">
          <Card className="space-y-4">
            <TextInput label="Tên" name="name" defaultValue={retailer?.name} required />
            <SelectInput label="Loại" name="type" value={retailer?.type ?? 'store'} options={[{ value: 'online', label: 'Kênh online (Shopee, TikTok...)' }, { value: 'store', label: 'Cửa hàng' }, { value: 'garage', label: 'Gara ô tô' }]} />
            <TextArea label="Địa chỉ" name="address" defaultValue={retailer?.address ?? ''} rows={2} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Điện thoại" name="phone" defaultValue={retailer?.phone ?? ''} />
              <SelectInput label="Tỉnh / Thành" name="provinceCode" value={retailer?.provinceCode ?? ''} options={[{ value: '', label: '— Không chọn —' }, ...provinces.map((p) => ({ value: p.code, label: p.name }))]} />
            </div>
            <TextInput label="Website / gian hàng" name="url" defaultValue={retailer?.url ?? ''} />
            <TextInput label="Link bản đồ" name="mapUrl" defaultValue={retailer?.mapUrl ?? ''} />
            <TextInput label="Thứ tự" name="sortOrder" type="number" defaultValue={retailer?.sortOrder ?? 0} />
            <CheckInput label="Đang hiển thị" name="isActive" checked={retailer?.isActive ?? true} />
          </Card>
        </ResourceForm>
      </div>
    </>
  )
}
RetailerForm.layout = [AdminLayout]
