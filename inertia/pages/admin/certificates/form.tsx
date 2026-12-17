import AdminLayout from '~/layouts/admin'
import { Card, CheckInput, FileInput, LangTabs, PageHeader, ResourceForm, TextArea, TextInput } from '~/components/admin/ui'

type Lang = { vi: string; en: string }

export default function CertificateForm({ certificate }: { certificate: { id: number; title: Lang; description: Lang | null; issuer: string | null; issuedOn: string; isActive: boolean; sortOrder: number; image: string | null; file: string | null } | null }) {
  const action = certificate ? `/admin/certificates/${certificate.id}` : '/admin/certificates'
  return (
    <>
      <PageHeader title={certificate ? certificate.title.vi : 'Thêm chứng nhận'} subtitle="Chỉ nhập chứng nhận và kết quả kiểm định có thật" />
      <div className="max-w-2xl">
        <ResourceForm action={action} method={certificate ? 'put' : 'post'} destroy={certificate ? `/admin/certificates/${certificate.id}` : undefined} back="/admin/certificates">
          <Card>
            <LangTabs>
              {(l) => (
                <div className="space-y-4">
                  <TextInput label="Tên chứng nhận" name={`title_${l}`} defaultValue={certificate?.title[l]} required={l === 'vi'} />
                  <TextArea label="Mô tả" name={`description_${l}`} defaultValue={certificate?.description?.[l]} rows={4} />
                </div>
              )}
            </LangTabs>
          </Card>
          <Card className="space-y-4">
            <TextInput label="Đơn vị cấp" name="issuer" defaultValue={certificate?.issuer ?? ''} />
            <TextInput label="Ngày cấp" name="issuedOn" type="date" defaultValue={certificate?.issuedOn} />
            <TextInput label="Thứ tự" name="sortOrder" type="number" defaultValue={certificate?.sortOrder ?? 0} />
            <FileInput label="Ảnh chứng nhận" name="image" current={certificate?.image} />
            <div>
              <label className="label" htmlFor="file">
                Tệp PDF (tuỳ chọn)
              </label>
              {certificate?.file && (
                <a href={certificate.file} target="_blank" className="mb-2 block text-sm text-primary underline">
                  Xem tệp hiện tại
                </a>
              )}
              <input id="file" name="file" type="file" accept="application/pdf" className="block text-sm" />
            </div>
            <CheckInput label="Hiển thị trên trang Kiểm chứng" name="isActive" checked={certificate?.isActive ?? true} />
          </Card>
        </ResourceForm>
      </div>
    </>
  )
}
CertificateForm.layout = [AdminLayout]
