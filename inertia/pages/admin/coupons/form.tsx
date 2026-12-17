import AdminLayout from '~/layouts/admin'
import { Card, CheckInput, LangTabs, PageHeader, ResourceForm, SelectInput, TextInput } from '~/components/admin/ui'

type Lang = { vi: string; en: string }
type Coupon = {
  id: number
  code: string
  description: Lang | null
  type: string
  value: number
  maxDiscount: number | null
  minOrderAmount: number
  usageLimit: number | null
  usagePerCustomer: number | null
  startsAt: string
  endsAt: string
  isActive: boolean
  isPublic: boolean
  usedCount: number
}

export default function CouponForm({ coupon }: { coupon: Coupon | null }) {
  const action = coupon ? `/admin/coupons/${coupon.id}` : '/admin/coupons'
  return (
    <>
      <PageHeader title={coupon ? `Mã ${coupon.code}` : 'Tạo mã giảm giá'} subtitle={coupon ? `Đã dùng ${coupon.usedCount} lần` : undefined} />
      <div className="max-w-2xl">
        <ResourceForm action={action} method={coupon ? 'put' : 'post'} back="/admin/coupons">
          <Card className="space-y-4">
            <TextInput label="Mã" name="code" defaultValue={coupon?.code} required hint="Chữ in hoa, số, gạch ngang. Ví dụ: ENSO10" className="font-mono uppercase" />
            <LangTabs>
              {(l) => <TextInput label="Mô tả hiển thị cho khách" name={`description_${l}`} defaultValue={coupon?.description?.[l]} />}
            </LangTabs>
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectInput label="Loại" name="type" value={coupon?.type ?? 'percent'} options={[{ value: 'percent', label: 'Giảm theo %' }, { value: 'fixed', label: 'Giảm số tiền' }, { value: 'free_shipping', label: 'Miễn phí vận chuyển' }]} />
              <TextInput label="Giá trị (% hoặc số tiền)" name="value" type="number" defaultValue={coupon?.value ?? 0} required />
              <TextInput label="Giảm tối đa (đ)" name="maxDiscount" type="number" defaultValue={coupon?.maxDiscount ?? ''} hint="Chỉ áp dụng cho loại %" />
              <TextInput label="Đơn tối thiểu (đ)" name="minOrderAmount" type="number" defaultValue={coupon?.minOrderAmount ?? 0} />
              <TextInput label="Tổng lượt dùng" name="usageLimit" type="number" defaultValue={coupon?.usageLimit ?? ''} hint="Để trống = không giới hạn" />
              <TextInput label="Lượt dùng mỗi khách" name="usagePerCustomer" type="number" defaultValue={coupon?.usagePerCustomer ?? ''} />
              <TextInput label="Bắt đầu" name="startsAt" type="datetime-local" defaultValue={coupon?.startsAt} />
              <TextInput label="Kết thúc" name="endsAt" type="datetime-local" defaultValue={coupon?.endsAt} />
            </div>
            <CheckInput label="Đang hoạt động" name="isActive" checked={coupon?.isActive ?? true} />
            <CheckInput label="Hiện công khai trên trang chủ" name="isPublic" checked={coupon?.isPublic ?? false} />
          </Card>
        </ResourceForm>
      </div>
    </>
  )
}

CouponForm.layout = [AdminLayout]
