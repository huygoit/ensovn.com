import { Link } from '@inertiajs/react'
import AccountLayout from '~/layouts/account'
import OrderList, { type OrderRow } from '~/components/order_table'
import { Pagination } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

const STATUSES = ['pending', 'confirmed', 'shipping', 'delivered', 'cancelled']

export default function Orders({ orders, meta, status }: { orders: OrderRow[]; meta: { currentPage: number; lastPage: number }; status: string | null }) {
  const { t, path } = useI18n()
  const href = (s: string | null, page = 1) => `${path('/account/orders')}?${new URLSearchParams({ ...(s ? { status: s } : {}), ...(page > 1 ? { page: String(page) } : {}) })}`
  return (
    <AccountLayout title={t('account.orders')}>
      <div className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {[null, ...STATUSES].map((s) => (
          <Link key={s ?? 'all'} href={href(s)} className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium ${status === s ? 'border-primary bg-primary text-white' : 'border-slate-200 bg-white text-ink'}`}>
            {s ? t(`order.statuses.${s}`) : t('catalog.all')}
          </Link>
        ))}
      </div>
      <OrderList orders={orders} />
      <Pagination meta={meta} hrefFor={(page) => href(status, page)} />
    </AccountLayout>
  )
}
