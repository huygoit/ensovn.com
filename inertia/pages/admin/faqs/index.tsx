import AdminLayout from '~/layouts/admin'
import { Badge, DeleteButton, EditLink, NewButton, PageHeader, RowActions, Table, Td } from '~/components/admin/ui'

const GROUP: Record<string, string> = { general: 'Chung', usage: 'Sử dụng', shipping: 'Vận chuyển', payment: 'Thanh toán' }

export default function FaqsIndex({ faqs }: { faqs: { id: number; question: string; group: string; showOnHome: boolean; isActive: boolean; sortOrder: number }[] }) {
  return (
    <>
      <PageHeader title="Câu hỏi thường gặp" action={<NewButton href="/admin/faqs/create" />} />
      <Table head={['Câu hỏi', 'Nhóm', 'Trang chủ', 'Trạng thái', '']}>
        {faqs.map((f) => (
          <tr key={f.id}>
            <Td className="font-medium">{f.question}</Td>
            <Td>{GROUP[f.group] ?? f.group}</Td>
            <Td>{f.showOnHome ? 'Có' : '—'}</Td>
            <Td>
              <Badge status={f.isActive ? 'active' : 'inactive'} label={f.isActive ? 'Hiện' : 'Ẩn'} />
            </Td>
            <Td>
              <RowActions>
                <EditLink href={`/admin/faqs/${f.id}/edit`} />
                <DeleteButton href={`/admin/faqs/${f.id}`} />
              </RowActions>
            </Td>
          </tr>
        ))}
      </Table>
    </>
  )
}
FaqsIndex.layout = [AdminLayout]
