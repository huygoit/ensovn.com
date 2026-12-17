import { Link, router, usePage } from '@inertiajs/react'
import { MailWarning, Package, Wallet } from 'lucide-react'
import AccountLayout from '~/layouts/account'
import OrderList, { type OrderRow } from '~/components/order_table'
import { useI18n } from '~/hooks/use_i18n'
import { formatPrice } from '~/lib/format'

type Props = { orders: OrderRow[]; stats: { orders: number; spent: number }; emailVerified: boolean }

export default function Overview({ orders, stats, emailVerified }: Props) {
  const { t, path } = useI18n()
  const { user } = usePage().props
  return (
    <AccountLayout title={t('account.hello', { name: user?.fullName ?? '' })}>
      {!emailVerified && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <span className="flex items-center gap-2">
            <MailWarning size={18} /> {t('auth.verifyNotice')}
          </span>
          <button type="button" onClick={() => router.post(path('/verify-email/resend'))} className="font-semibold underline">
            {t('auth.verifyResend')}
          </button>
        </div>
      )}
      <div className="mb-8 grid grid-cols-2 gap-4">
        <div className="card flex items-center gap-4 p-5">
          <Package size={28} className="text-primary" />
          <div>
            <p className="text-2xl font-extrabold text-ink">{stats.orders}</p>
            <p className="text-sm text-slate-500">{t('account.totalOrders')}</p>
          </div>
        </div>
        <div className="card flex items-center gap-4 p-5">
          <Wallet size={28} className="text-accent" />
          <div>
            <p className="text-2xl font-extrabold text-ink">{formatPrice(stats.spent)}</p>
            <p className="text-sm text-slate-500">{t('account.totalSpent')}</p>
          </div>
        </div>
      </div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold">{t('account.recentOrders')}</h2>
        <Link href={path('/account/orders')} className="text-sm font-semibold text-primary hover:underline">
          {t('common.viewAll')}
        </Link>
      </div>
      <OrderList orders={orders} />
    </AccountLayout>
  )
}
