import { useEffect } from 'react'
import { Link, router } from '@inertiajs/react'
import { CircleCheckBig, CreditCard } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import OrderDetail, { type OrderData } from '~/components/order_detail'
import { useI18n } from '~/hooks/use_i18n'
import { trackEvent } from '~/lib/analytics'

export default function ThankYou({ order }: { order: OrderData }) {
  const { t, path } = useI18n()

  useEffect(() => {
    // Chỉ ghi nhận chuyển đổi một lần cho mỗi đơn
    const key = `enso_purchase_${order.code}`
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1')
      trackEvent('purchase', { value: order.total, orderCode: order.code })
    }
  }, [order.code])

  return (
    <StoreLayout>
      <Seo title={t('order.thankYou')} noindex />
      <div className="container-page max-w-3xl py-8">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 flex size-20 items-center justify-center rounded-full bg-accent-50 text-accent">
            <CircleCheckBig size={44} strokeWidth={1.6} />
          </span>
          <h1 className="text-2xl font-extrabold sm:text-3xl">{t('order.thankYou')}</h1>
          <p className="mx-auto mt-2 max-w-lg text-slate-600">{t('order.thankYouText', { code: order.code, email: order.email })}</p>
          {order.canPay && (
            <button type="button" onClick={() => router.post(path(`/orders/${order.code}/pay`))} className="btn-primary mt-5">
              <CreditCard size={18} /> {t('order.payNow')}
            </button>
          )}
        </div>
        <OrderDetail order={order} />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={path('/products')} className="btn-outline">
            {t('cart.continue')}
          </Link>
          <Link href={path(`/orders/${order.code}`)} className="btn-primary">
            {t('order.detail')}
          </Link>
        </div>
      </div>
    </StoreLayout>
  )
}
