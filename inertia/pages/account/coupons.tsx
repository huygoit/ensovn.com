import { Ticket } from 'lucide-react'
import AccountLayout from '~/layouts/account'
import { CouponStrip, type CouponData } from '~/pages/home'
import { EmptyState } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

export default function Coupons({ coupons }: { coupons: CouponData[] }) {
  const { t } = useI18n()
  return (
    <AccountLayout title={t('account.coupons')}>
      {coupons.length ? (
        <div className="-mx-4 sm:-mx-6 lg:-mx-8 [&_h2]:hidden [&_section]:mt-0">
          <CouponStrip coupons={coupons} />
        </div>
      ) : (
        <div className="card">
          <EmptyState icon={<Ticket size={34} />} title={t('account.coupons')} />
        </div>
      )}
    </AccountLayout>
  )
}
