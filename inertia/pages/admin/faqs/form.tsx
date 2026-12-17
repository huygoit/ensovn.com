import AdminLayout from '~/layouts/admin'
import { Card, CheckInput, LangTabs, PageHeader, ResourceForm, SelectInput, TextArea, TextInput } from '~/components/admin/ui'

type Lang = { vi: string; en: string }

const GROUPS = [
  { value: 'general', label: 'Chung' },
  { value: 'usage', label: 'Sử dụng' },
  { value: 'shipping', label: 'Vận chuyển' },
  { value: 'payment', label: 'Thanh toán' },
]

export default function FaqForm({ faq }: { faq: { id: number; question: Lang; answer: Lang; group: string; showOnHome: boolean; isActive: boolean; sortOrder: number } | null }) {
  const action = faq ? `/admin/faqs/${faq.id}` : '/admin/faqs'
  return (
    <>
      <PageHeader title={faq ? 'Sửa câu hỏi' : 'Thêm câu hỏi'} />
      <div className="max-w-2xl">
        <ResourceForm action={action} method={faq ? 'put' : 'post'} destroy={faq ? `/admin/faqs/${faq.id}` : undefined} back="/admin/faqs">
          <Card>
            <LangTabs>
              {(l) => (
                <div className="space-y-4">
                  <TextInput label="Câu hỏi" name={`question_${l}`} defaultValue={faq?.question[l]} required={l === 'vi'} />
                  <TextArea label="Câu trả lời (Markdown)" name={`answer_${l}`} defaultValue={faq?.answer[l]} rows={6} />
                </div>
              )}
            </LangTabs>
          </Card>
          <Card className="space-y-4">
            <SelectInput label="Nhóm" name="group" value={faq?.group ?? 'general'} options={GROUPS} />
            <TextInput label="Thứ tự" name="sortOrder" type="number" defaultValue={faq?.sortOrder ?? 0} />
            <CheckInput label="Hiện ở trang chủ" name="showOnHome" checked={faq?.showOnHome ?? false} />
            <CheckInput label="Đang hiển thị" name="isActive" checked={faq?.isActive ?? true} />
          </Card>
        </ResourceForm>
      </div>
    </>
  )
}
FaqForm.layout = [AdminLayout]
