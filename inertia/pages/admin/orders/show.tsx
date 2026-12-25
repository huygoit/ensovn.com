import { useForm } from '@inertiajs/react'
import { Printer, RefreshCw, Save } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Badge, Card, DateText, Money, PageHeader, TextArea, TextInput } from '~/components/admin/ui'

const STATUS: Record<string, string> = {
  pending: 'Chờ xác nhận',
  confirmed: 'Đã xác nhận',
  shipping: 'Đang giao',
  delivered: 'Đã giao',
  cancelled: 'Đã huỷ',
  failed_delivery: 'Giao thất bại',
  returned: 'Đã hoàn',
}
const PAYMENT: Record<string, string> = { unpaid: 'Chưa thanh toán', paid: 'Đã thanh toán', failed: 'Thất bại', refunded: 'Đã hoàn tiền' }

type Item = { name: string; variantLabel: string | null; sku: string; quantity: number; unitPrice: number; lineTotal: number }
type History = { status: string; from: string | null; note: string | null; actor: string; createdAt: string }
type Order = {
  code: string
  status: string
  paymentMethod: string
  paymentStatus: string
  customerName: string
  email: string
  phone: string
  address: string
  note: string | null
  adminNote: string | null
  subtotal: number
  shippingFee: number
  discount: number
  total: number
  couponCode: string | null
  shippingCarrier: string | null
  trackingCode: string | null
  vatRequested: boolean
  vatCompanyName: string | null
  vatTaxCode: string | null
  vatAddress: string | null
  vatEmail: string | null
  ipAddress: string | null
  utmSource: string | null
  utmMedium: string | null
  utmCampaign: string | null
  userId: number | null
  createdAt: string
  nextStatuses: string[]
  items: Item[]
  histories: History[]
  transactions: { txnRef: string; amount: number; status: string; createdAt: string }[]
  returns: { id: number; reason: string; status: string; createdAt: string }[]
}

export default function OrderShow({ order }: { order: Order }) {
  const statusForm = useForm({ status: order.nextStatuses[0] ?? '', note: '', shippingCarrier: order.shippingCarrier ?? '', trackingCode: order.trackingCode ?? '' })
  const noteForm = useForm({ adminNote: order.adminNote ?? '' })

  return (
    <>
      <PageHeader
        title={order.code}
        subtitle={`${order.customerName} · ${order.phone}`}
        action={
          <a href={`/admin/orders/${order.code}/print`} target="_blank" className="btn-outline btn-sm">
            <Printer size={15} /> In phiếu giao
          </a>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Card>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge status={order.status} label={STATUS[order.status] ?? order.status} />
              <Badge status={order.paymentStatus} label={`${order.paymentMethod.toUpperCase()} · ${PAYMENT[order.paymentStatus] ?? order.paymentStatus}`} />
              <span className="text-sm text-slate-400">
                <DateText iso={order.createdAt} />
              </span>
            </div>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-slate-100">
                {order.items.map((i, n) => (
                  <tr key={n}>
                    <td className="py-2.5">
                      <span className="font-medium text-ink">{i.name}</span>
                      {i.variantLabel && <span className="block text-xs text-slate-400">{i.variantLabel} · {i.sku}</span>}
                    </td>
                    <td className="py-2.5 text-right text-slate-500">x{i.quantity}</td>
                    <td className="py-2.5 text-right font-semibold">
                      <Money value={i.lineTotal} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <dl className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-sm">
              <Row label="Tạm tính" value={<Money value={order.subtotal} />} />
              <Row label="Phí vận chuyển" value={<Money value={order.shippingFee} />} />
              {order.discount > 0 && <Row label={`Giảm giá ${order.couponCode ?? ''}`} value={<span className="text-accent-dark">-<Money value={order.discount} /></span>} />}
              <div className="flex justify-between pt-1 text-base font-extrabold">
                <dt>Tổng cộng</dt>
                <dd className="text-primary">
                  <Money value={order.total} />
                </dd>
              </div>
            </dl>
          </Card>

          <Card>
            <h2 className="mb-4 font-bold">Lịch sử trạng thái</h2>
            <ol className="space-y-3">
              {order.histories.map((h, n) => (
                <li key={n} className="flex gap-3 text-sm">
                  <span className="mt-1 size-2 shrink-0 rounded-full bg-primary" />
                  <div>
                    <span className="font-semibold">{STATUS[h.status] ?? h.status}</span>
                    <span className="text-slate-400"> · {h.actor} · <DateText iso={h.createdAt} /></span>
                    {h.note && <p className="text-slate-600">{h.note}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          {order.transactions.length > 0 && (
            <Card>
              <h2 className="mb-3 font-bold">Giao dịch thanh toán</h2>
              {order.transactions.map((t) => (
                <div key={t.txnRef} className="flex items-center justify-between py-1.5 text-sm">
                  <span className="font-mono text-xs text-slate-500">{t.txnRef}</span>
                  <span>
                    <Money value={t.amount} /> · <Badge status={t.status} label={t.status} />
                  </span>
                </div>
              ))}
            </Card>
          )}
        </div>

        <div className="space-y-5">
          {order.nextStatuses.length > 0 && (
            <Card>
              <h2 className="mb-3 font-bold">Cập nhật trạng thái</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  statusForm.post(`/admin/orders/${order.code}/status`)
                }}
                className="space-y-3"
              >
                <select value={statusForm.data.status} onChange={(e) => statusForm.setData('status', e.target.value)} className="input" aria-label="Trạng thái mới">
                  {order.nextStatuses.map((s) => (
                    <option key={s} value={s}>
                      {STATUS[s] ?? s}
                    </option>
                  ))}
                </select>
                {statusForm.data.status === 'shipping' && (
                  <>
                    <TextInput label="Đơn vị vận chuyển" name="carrier" value={statusForm.data.shippingCarrier} onChange={(e) => statusForm.setData('shippingCarrier', e.target.value)} />
                    <TextInput label="Mã vận đơn" name="tracking" value={statusForm.data.trackingCode} onChange={(e) => statusForm.setData('trackingCode', e.target.value)} />
                  </>
                )}
                <TextArea label="Ghi chú (gửi kèm email cho khách)" name="note" value={statusForm.data.note} onChange={(e) => statusForm.setData('note', e.target.value)} rows={2} />
                <button type="submit" disabled={statusForm.processing} className="btn-primary w-full">
                  <RefreshCw size={16} /> Cập nhật
                </button>
              </form>
            </Card>
          )}

          <Card>
            <h2 className="mb-3 font-bold">Người nhận</h2>
            <p className="text-sm font-semibold">{order.customerName}</p>
            <p className="text-sm">{order.phone}</p>
            <p className="text-sm text-slate-500">{order.email}</p>
            <p className="mt-1 text-sm">{order.address}</p>
            {order.note && <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-sm">Ghi chú của khách: {order.note}</p>}
            {order.userId && (
              <a href={`/admin/customers/${order.userId}`} className="mt-2 inline-block text-sm font-medium text-primary hover:underline">
                Xem khách hàng
              </a>
            )}
          </Card>

          {order.vatRequested && (
            <Card>
              <h2 className="mb-2 font-bold">Hoá đơn VAT</h2>
              <p className="text-sm">{order.vatCompanyName}</p>
              <p className="text-sm text-slate-500">MST: {order.vatTaxCode}</p>
              <p className="text-sm text-slate-500">{order.vatAddress}</p>
              <p className="text-sm text-slate-500">{order.vatEmail}</p>
            </Card>
          )}

          <Card>
            <h2 className="mb-3 font-bold">Ghi chú nội bộ</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                noteForm.put(`/admin/orders/${order.code}/note`)
              }}
            >
              <textarea value={noteForm.data.adminNote} onChange={(e) => noteForm.setData('adminNote', e.target.value)} rows={3} className="input" placeholder="Chỉ nhân viên thấy" />
              <button type="submit" disabled={noteForm.processing} className="btn-outline btn-sm mt-2">
                <Save size={15} /> Lưu ghi chú
              </button>
            </form>
          </Card>

          {(order.utmSource || order.ipAddress) && (
            <Card>
              <h2 className="mb-2 font-bold">Nguồn</h2>
              {order.utmSource && <p className="text-sm text-slate-500">{[order.utmSource, order.utmMedium, order.utmCampaign].filter(Boolean).join(' / ')}</p>}
              {order.ipAddress && <p className="text-sm text-slate-400">IP: {order.ipAddress}</p>}
            </Card>
          )}
        </div>
      </div>
    </>
  )
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between">
      <dt className="text-slate-500">{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

OrderShow.layout = [AdminLayout]
