import AdminLayout from '~/layouts/admin'
import { Card, CheckInput, LangTabs, PageHeader, ResourceForm, SelectInput, TextArea, TextInput } from '~/components/admin/ui'

type Lang = { vi: string; en: string }
type Category = { id: number; name: Lang; slug: Lang; description: Lang | null; icon: string; isActive: boolean; sortOrder: number }

const LABELS: Record<string, string> = {
  refrigerator: 'Tủ lạnh',
  'cooking-pot': 'Nồi (nhà bếp)',
  shirt: 'Áo (tủ quần áo)',
  footprints: 'Dấu chân (giày)',
  archive: 'Hộp (tủ giày)',
  car: 'Xe hơi',
  package: 'Hộp (combo)',
}

export default function CategoryForm({ category, icons }: { category: Category | null; icons: string[] }) {
  const action = category ? `/admin/categories/${category.id}` : '/admin/categories'
  return (
    <>
      <PageHeader title={category ? category.name.vi : 'Thêm danh mục'} />
      <div className="max-w-2xl">
        <ResourceForm action={action} method={category ? 'put' : 'post'} destroy={category ? `/admin/categories/${category.id}` : undefined} back="/admin/categories">
          <Card>
            <LangTabs>
              {(l) => (
                <div className="space-y-4">
                  <TextInput label="Tên danh mục" name={`name_${l}`} defaultValue={category?.name[l]} required={l === 'vi'} />
                  <TextInput label="Đường dẫn (slug)" name={`slug_${l}`} defaultValue={category?.slug[l]} hint="Để trống sẽ tự tạo từ tên" />
                  <TextArea label="Mô tả" name={`description_${l}`} defaultValue={category?.description?.[l]} rows={3} />
                </div>
              )}
            </LangTabs>
          </Card>
          <Card className="space-y-4">
            <SelectInput label="Biểu tượng" name="icon" value={category?.icon ?? 'package'} options={icons.map((i) => ({ value: i, label: LABELS[i] ?? i }))} />
            <TextInput label="Thứ tự hiển thị" name="sortOrder" type="number" defaultValue={category?.sortOrder ?? 0} />
            <CheckInput label="Hiển thị trên menu" name="isActive" checked={category?.isActive ?? true} />
          </Card>
        </ResourceForm>
      </div>
    </>
  )
}

CategoryForm.layout = [AdminLayout]
