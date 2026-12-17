import AdminLayout from '~/layouts/admin'
import { Card, CheckInput, LangTabs, PageHeader, ResourceForm, SelectInput, TextArea, TextInput } from '~/components/admin/ui'

type Lang = { vi: string; en: string }

export default function PageForm({ page }: { page: { id: number; title: Lang; slug: Lang; content: Lang; metaDescription: Lang | null; type: string; showInFooter: boolean; isActive: boolean; sortOrder: number } | null }) {
  const action = page ? `/admin/pages/${page.id}` : '/admin/pages'
  return (
    <>
      <PageHeader title={page ? page.title.vi : 'Tạo trang'} />
      <ResourceForm action={action} method={page ? 'put' : 'post'} destroy={page ? `/admin/pages/${page.id}` : undefined} back="/admin/pages">
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <LangTabs>
              {(l) => (
                <div className="space-y-4">
                  <TextInput label="Tiêu đề" name={`title_${l}`} defaultValue={page?.title[l]} required={l === 'vi'} />
                  <TextInput label="Đường dẫn (slug)" name={`slug_${l}`} defaultValue={page?.slug[l]} hint="Để trống sẽ tự tạo từ tiêu đề" />
                  <TextArea label="Nội dung (Markdown)" name={`content_${l}`} defaultValue={page?.content[l]} rows={16} />
                  <TextArea label="Mô tả SEO" name={`metaDescription_${l}`} defaultValue={page?.metaDescription?.[l]} rows={2} />
                </div>
              )}
            </LangTabs>
          </Card>
          <Card className="space-y-4">
            <SelectInput label="Loại" name="type" value={page?.type ?? 'page'} options={[{ value: 'page', label: 'Trang thường' }, { value: 'policy', label: 'Chính sách (footer)' }]} />
            <TextInput label="Thứ tự" name="sortOrder" type="number" defaultValue={page?.sortOrder ?? 0} />
            <CheckInput label="Hiện ở chân trang" name="showInFooter" checked={page?.showInFooter ?? false} />
            <CheckInput label="Đang hiển thị" name="isActive" checked={page?.isActive ?? true} />
          </Card>
        </div>
      </ResourceForm>
    </>
  )
}
PageForm.layout = [AdminLayout]
