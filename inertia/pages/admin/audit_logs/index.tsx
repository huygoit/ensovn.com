import AdminLayout from '~/layouts/admin'
import { DateText, PageHeader, Pager, Table, Td } from '~/components/admin/ui'

type Meta = { currentPage: number; lastPage: number; total: number }

export default function AuditLogsIndex({ logs, meta }: { logs: { id: number; action: string; entity: string; actor: string; ip: string | null; data: string | null; createdAt: string }[]; meta: Meta }) {
  return (
    <>
      <PageHeader title="Nhật ký hoạt động" />
      <Table head={['Thời điểm', 'Người thực hiện', 'Hành động', 'Đối tượng', 'Chi tiết']}>
        {logs.map((l) => (
          <tr key={l.id}>
            <Td>
              <DateText iso={l.createdAt} />
            </Td>
            <Td>{l.actor}</Td>
            <Td className="font-mono text-xs">{l.action}</Td>
            <Td>{l.entity}</Td>
            <Td className="max-w-xs truncate text-xs text-slate-400">{l.data ?? l.ip}</Td>
          </tr>
        ))}
      </Table>
      <Pager meta={meta} />
    </>
  )
}
AuditLogsIndex.layout = [AdminLayout]
