import { Link } from '@inertiajs/react'
import { Eye } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Badge, DateText, Money, PageHeader, StatCard, Table, Td } from '~/components/admin/ui'

const STATUS: Record<string, string> = {
  pending: 'Chờ xác nhận',
  confirmed: 'Đã xác nhận',
  shipping: 'Đang giao',
  delivered: 'Đã giao',
  cancelled: 'Đã huỷ',
  failed_delivery: 'Giao thất bại',
  returned: 'Đã hoàn',
}

type Props = {
  stats: { revenue: number; orders: number; todayRevenue: number; todayOrders: number; monthRevenue: number; monthOrders: number }
  todos: { pendingOrders: number; pendingReturns: number; pendingReviews: number; pendingQuestions: number; newLeads: number }
  lowStock: { id: number; sku: string; name: string; label: string; stock: number; productId: number }[]
  recentOrders: { code: string; customerName: string; total: number; status: string; paymentStatus: string; createdAt: string }[]
  chart: { day: string; revenue: number; orders: number }[]
  topProducts: { name: string; quantity: number; revenue: number }[]
}

export default function Dashboard({ stats, todos, lowStock, recentOrders, chart, topProducts }: Props) {
  const max = Math.max(1, ...chart.map((d) => d.revenue))
  const todoItems = [
    { label: 'Đơn chờ xác nhận', value: todos.pendingOrders, href: '/admin/orders?status=pending' },
    { label: 'Yêu cầu đổi trả', value: todos.pendingReturns, href: '/admin/returns?status=pending' },
    { label: 'Đánh giá chờ duyệt', value: todos.pendingReviews, href: '/admin/reviews?status=pending' },
    { label: 'Câu hỏi chờ trả lời', value: todos.pendingQuestions, href: '/admin/questions?status=pending' },
    { label: 'Khách tiềm năng mới', value: todos.newLeads, href: '/admin/leads?status=new' },
  ]

  return (
    <>
      <PageHeader title="Bảng điều khiển" subtitle="Tình hình bán hàng của Enso" />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Doanh thu hôm nay" value={<Money value={stats.todayRevenue} />} hint={`${stats.todayOrders} đơn`} />
        <StatCard label="Doanh thu tháng này" value={<Money value={stats.monthRevenue} />} hint={`${stats.monthOrders} đơn`} tone="accent" />
        <StatCard label="Tổng doanh thu" value={<Money value={stats.revenue} />} hint={`${stats.orders} đơn`} />
        <StatCard label="Đơn chờ xử lý" value={todos.pendingOrders} href="/admin/orders?status=pending" tone={todos.pendingOrders ? 'sale' : 'primary'} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <div className="card min-w-0 p-5 lg:col-span-2">
          <h2 className="mb-4 font-bold">Doanh thu 30 ngày</h2>
          <div className="flex h-40 items-end gap-1">
            {chart.map((d) => (
              <div key={d.day} className="group relative min-w-0 flex-1" title={`${d.day}: ${d.revenue.toLocaleString('vi-VN')}₫ · ${d.orders} đơn`}>
                <div className="w-full rounded-t bg-primary/80 group-hover:bg-primary" style={{ height: `${Math.max(2, (d.revenue / max) * 100)}%` }} />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-slate-400">
            <span>{chart[0].day.slice(5)}</span>
            <span>{chart[chart.length - 1].day.slice(5)}</span>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="mb-3 font-bold">Việc cần làm</h2>
          <ul className="space-y-2">
            {todoItems.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-mist">
                  <span className="text-sm">{t.label}</span>
                  <span className={`badge ${t.value ? 'bg-sale text-white' : 'bg-slate-100 text-slate-500'}`}>{t.value}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <h2 className="mb-3 font-bold">Đơn hàng mới</h2>
          <Table head={['Mã đơn', 'Khách', 'Tổng', 'Trạng thái', 'Ngày', '']}>
            {recentOrders.map((o) => (
              <tr key={o.code}>
                <Td className="font-mono font-semibold">{o.code}</Td>
                <Td>{o.customerName}</Td>
                <Td>
                  <Money value={o.total} />
                </Td>
                <Td>
                  <Badge status={o.status} label={STATUS[o.status] ?? o.status} />
                </Td>
                <Td>
                  <DateText iso={o.createdAt} />
                </Td>
                <Td>
                  <Link href={`/admin/orders/${o.code}`} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                    <Eye size={14} /> Xem
                  </Link>
                </Td>
              </tr>
            ))}
          </Table>
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <h2 className="mb-3 font-bold">Bán chạy tháng này</h2>
            {topProducts.length === 0 && <p className="text-sm text-slate-400">Chưa có dữ liệu</p>}
            <ul className="space-y-2.5">
              {topProducts.map((p) => (
                <li key={p.name} className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate">{p.name}</span>
                  <span className="shrink-0 font-semibold text-ink">
                    <Money value={p.revenue} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-5">
            <h2 className="mb-3 font-bold">Sắp hết hàng</h2>
            {lowStock.length === 0 && <p className="text-sm text-slate-400">Tồn kho ổn định</p>}
            <ul className="space-y-2.5">
              {lowStock.map((v) => (
                <li key={v.id} className="flex items-center justify-between gap-3 text-sm">
                  <Link href={`/admin/products/${v.productId}/edit`} className="min-w-0 truncate hover:text-primary">
                    {v.name} {v.label && <span className="text-slate-400">· {v.label}</span>}
                  </Link>
                  <span className={`shrink-0 font-bold ${v.stock === 0 ? 'text-sale' : 'text-amber-600'}`}>{v.stock}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

Dashboard.layout = [AdminLayout]
