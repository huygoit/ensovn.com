import AdminLayout from '~/layouts/admin'
import { Badge, DeleteButton, EditLink, EmptyRow, NewButton, PageHeader, RowActions, Table, Td } from '~/components/admin/ui'

export default function CertificatesIndex({ certificates }: { certificates: { id: number; title: string; issuer: string | null; isActive: boolean; image: string | null }[] }) {
  return (
    <>
      <PageHeader title="Chứng nhận" subtitle="Chỉ đăng kết quả kiểm định và giấy chứng nhận thật" action={<NewButton href="/admin/certificates/create" />} />
      <Table head={['Chứng nhận', 'Đơn vị cấp', 'Trạng thái', '']}>
        {certificates.length === 0 && <EmptyRow cols={4} text="Chưa có chứng nhận nào" />}
        {certificates.map((c) => (
          <tr key={c.id}>
            <Td>
              <span className="flex items-center gap-3">
                {c.image && <img src={c.image} alt="" className="h-12 w-12 rounded-lg object-cover" />}
                <span className="font-semibold">{c.title}</span>
              </span>
            </Td>
            <Td>{c.issuer ?? '—'}</Td>
            <Td>
              <Badge status={c.isActive ? 'active' : 'inactive'} label={c.isActive ? 'Hiện' : 'Ẩn'} />
            </Td>
            <Td>
              <RowActions>
                <EditLink href={`/admin/certificates/${c.id}/edit`} />
                <DeleteButton href={`/admin/certificates/${c.id}`} />
              </RowActions>
            </Td>
          </tr>
        ))}
      </Table>
    </>
  )
}
CertificatesIndex.layout = [AdminLayout]
