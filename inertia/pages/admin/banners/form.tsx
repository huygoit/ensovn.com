import AdminLayout from '~/layouts/admin'
import { Card, CheckInput, FileInput, LangTabs, PageHeader, ResourceForm, TextInput } from '~/components/admin/ui'

type Lang = { vi: string; en: string }
type Banner = { id: number; title: Lang; subtitle: Lang | null; ctaLabel: Lang | null; linkUrl: string | null; sortOrder: number; startsAt: string; endsAt: string; isActive: boolean; image: string | null; mobileImage: string | null }

export default function BannerForm({ banner }: { banner: Banner | null }) {
  const action = banner ? `/admin/banners/${banner.id}` : '/admin/banners'
  return (
    <>
      <PageHeader title={banner ? banner.title.vi : 'Thêm banner'} />
      <div className="max-w-2xl">
        <ResourceForm action={action} method={banner ? 'put' : 'post'} destroy={banner ? `/admin/banners/${banner.id}` : undefined} back="/admin/banners">
          <Card>
            <LangTabs>
              {(l) => (
                <div className="space-y-4">
                  <TextInput label="Tiêu đề" name={`title_${l}`} defaultValue={banner?.title[l]} required={l === 'vi'} />
                  <TextInput label="Dòng phụ" name={`subtitle_${l}`} defaultValue={banner?.subtitle?.[l]} />
                  <TextInput label="Chữ trên nút" name={`ctaLabel_${l}`} defaultValue={banner?.ctaLabel?.[l]} />
                </div>
              )}
            </LangTabs>
          </Card>
          <Card className="space-y-4">
            <TextInput label="Liên kết khi bấm" name="linkUrl" defaultValue={banner?.linkUrl ?? ''} hint="Ví dụ: /products?category=tu-lanh" />
            <input type="hidden" name="position" value="hero" />
            <TextInput label="Thứ tự" name="sortOrder" type="number" defaultValue={banner?.sortOrder ?? 0} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Bắt đầu hiển thị" name="startsAt" type="datetime-local" defaultValue={banner?.startsAt} />
              <TextInput label="Ngừng hiển thị" name="endsAt" type="datetime-local" defaultValue={banner?.endsAt} />
            </div>
            <FileInput label="Ảnh banner (desktop)" name="image" current={banner?.image} hint="Không có ảnh thì trang chủ dùng nền màu thương hiệu" />
            <FileInput label="Ảnh banner (mobile)" name="mobileImage" current={banner?.mobileImage} />
            <CheckInput label="Đang hiển thị" name="isActive" checked={banner?.isActive ?? true} />
          </Card>
        </ResourceForm>
      </div>
    </>
  )
}

BannerForm.layout = [AdminLayout]
