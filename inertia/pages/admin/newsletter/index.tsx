import { Download } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Badge, DateText, PageHeader, Pager, Table, Td } from '~/components/admin/ui'

type Meta = { currentPage: number; lastPage: number; total: number }

export default function NewsletterIndex({ subscribers, meta, active }: { subscribers: { id: number; email: string; locale: string; unsubscribed: boolean; createdAt: string }[]; meta: Meta; active: number }) {
  return (
    <>
      <PageHeader
        title="Newsletter"
        subtitle={`${active} email đang đăng ký`}
        action={
          <a href="/admin/newsletter/export" className="btn-outline btn-sm">
            <Download size={15} /> Xuất CSV
          </a>
        }
      />
      <Table head={['Email', 'Ngôn ngữ', 'Trạng thái', 'Ngày đăng ký']}>
        {subscribers.map((s) => (
          <tr key={s.id}>
            <Td className="font-medium">{s.email}</Td>
            <Td className="uppercase">{s.locale}</Td>
            <Td>
              <Badge status={s.unsubscribed ? 'inactive' : 'active'} label={s.unsubscribed ? 'Đã huỷ' : 'Đang nhận'} />
            </Td>
            <Td>
              <DateText iso={s.createdAt} />
            </Td>
          </tr>
        ))}
      </Table>
      <Pager meta={meta} />
    </>
  )
}
NewsletterIndex.layout = [AdminLayout]
