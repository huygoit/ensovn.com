import { Link } from '@inertiajs/react'
import { ChevronRight, Package } from 'lucide-react'
import { StatusBadge } from '~/components/order_detail'
import { EmptyState } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { formatDate, formatPrice } from '~/lib/format'

export type OrderRow = { code: string; status: string; paymentStatus: string; paymentMethod: string; total: number; createdAt: string }

export default function OrderList({ orders }: { orders: OrderRow[] }) {
  const { t, path, locale } = useI18n()
  if (!orders.length) {
    return (
      <div className="card">
        <EmptyState
          icon={<Package size={34} />}
          title={t('account.noOrders')}
          action={
            <Link href={path('/products')} className="btn-primary">
              {t('cart.continue')}
            </Link>
          }
        />
      </div>
    )
  }
  return (
    <ul className="card divide-y divide-slate-100">
      {orders.map((o) => (
        <li key={o.code}>
          <Link href={path(`/orders/${o.code}`)} className="flex items-center gap-4 p-4 hover:bg-mist">
            <div className="min-w-0 flex-1">
              <p className="font-mono font-semibold text-ink">{o.code}</p>
              <p className="text-xs text-slate-500">{formatDate(o.createdAt, locale, true)}</p>
            </div>
            <div className="hidden sm:block">
              <StatusBadge status={o.status} />
            </div>
            <div className="text-right">
              <p className="font-bold text-ink">{formatPrice(o.total)}</p>
              <p className="text-xs text-slate-500 sm:hidden">{t(`order.statuses.${o.status}`)}</p>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
          </Link>
        </li>
      ))}
    </ul>
  )
}
