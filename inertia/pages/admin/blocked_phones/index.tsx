import { router } from '@inertiajs/react'
import { Ban } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Card, DateText, DeleteButton, EmptyRow, PageHeader, RowActions, Table, Td, TextInput } from '~/components/admin/ui'

export default function BlockedPhonesIndex({ phones }: { phones: { id: number; phone: string; reason: string | null; createdAt: string }[] }) {
  return (
    <>
      <PageHeader title="Chặn số điện thoại" subtitle="Số bị chặn không đặt được hàng COD" />
      <Card className="mb-5">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            router.post('/admin/blocked-phones', Object.fromEntries(new FormData(e.currentTarget)), { preserveScroll: true, onSuccess: () => (e.target as HTMLFormElement).reset() })
          }}
          className="flex flex-wrap items-end gap-3"
        >
          <div className="w-48">
            <TextInput label="Số điện thoại" name="phone" required placeholder="0901234567" />
          </div>
          <div className="w-72">
            <TextInput label="Lý do" name="reason" />
          </div>
          <button type="submit" className="btn-primary btn-sm">
            <Ban size={15} /> Chặn
          </button>
        </form>
      </Card>
      <Table head={['Số điện thoại', 'Lý do', 'Ngày chặn', '']}>
        {phones.length === 0 && <EmptyRow cols={4} text="Chưa chặn số nào" />}
        {phones.map((p) => (
          <tr key={p.id}>
            <Td className="font-mono font-semibold">{p.phone}</Td>
            <Td>{p.reason ?? '—'}</Td>
            <Td>
              <DateText iso={p.createdAt} />
            </Td>
            <Td>
              <RowActions>
                <DeleteButton href={`/admin/blocked-phones/${p.id}`} label="Bỏ chặn" confirm="Bỏ chặn số này?" />
              </RowActions>
            </Td>
          </tr>
        ))}
      </Table>
    </>
  )
}
BlockedPhonesIndex.layout = [AdminLayout]
