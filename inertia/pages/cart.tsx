import { Link, router } from '@inertiajs/react'
import { ShieldCheck, ShoppingBag, Trash2 } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { CouponStrip, type CouponData } from '~/pages/home'
import { CouponInput, Totals } from '~/components/order_summary'
import { FreeShippingBar, removeCartItem, updateCartItem } from '~/components/cart_drawer'
import { Breadcrumbs, EmptyState, ProductImage, QuantityInput } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { formatPrice } from '~/lib/format'
import { trackEvent } from '~/lib/analytics'
import type { CartSummaryData } from '~/types'

export default function Cart({ summary, coupons }: { summary: CartSummaryData; coupons: CouponData[] }) {
  const { t, path, locale } = useI18n()

  return (
    <StoreLayout>
      <Seo title={t('cart.title')} noindex />
      <div className="container-page">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: t('cart.title') }]} />
        <h1 className="mb-6 text-2xl font-extrabold sm:text-3xl">
          {t('cart.title')} {summary.count > 0 && <span className="text-lg font-medium text-slate-400">({summary.count})</span>}
        </h1>

        {summary.lines.length === 0 ? (
          <div className="card">
            <EmptyState
              icon={<ShoppingBag size={34} />}
              title={t('cart.empty')}
              text={t('cart.emptyHint')}
              action={
                <Link href={path('/products')} className="btn-primary">
                  {t('cart.continue')}
                </Link>
              }
            />
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_380px] lg:gap-8">
            <div className="space-y-4">
              <FreeShippingBar summary={summary} />
              <ul className="card divide-y divide-slate-100">
                {summary.lines.map((line) => (
                  <li key={line.id} className="flex gap-3 p-4 sm:gap-5 sm:p-5">
                    <Link href={path(`/products/${line.slug}`)} className="size-20 shrink-0 overflow-hidden rounded-xl border border-slate-100 sm:size-24">
                      <ProductImage src={line.image} alt={line.name} />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
                      <div className="min-w-0 flex-1">
                        <Link href={path(`/products/${line.slug}`)} className="line-clamp-2 font-semibold text-ink hover:text-primary">
                          {line.name}
                        </Link>
                        {line.variantLabel && <p className="mt-0.5 text-sm text-slate-500">{line.variantLabel}</p>}
                        <p className="mt-1 text-sm">
                          <span className={line.flashQuantity > 0 ? 'font-semibold text-sale' : 'text-slate-600'}>{formatPrice(line.unitPrice)}</span>
                          {line.unitPrice < line.regularPrice && <span className="ml-2 text-xs text-slate-400 line-through">{formatPrice(line.regularPrice)}</span>}
                        </p>
                        {line.flashQuantity > 0 && line.flashQuantity < line.quantity && <p className="mt-0.5 text-xs text-sale">{t('cart.flashNote', { count: line.flashQuantity })}</p>}
                        {line.quantity > line.available && <p className="mt-0.5 text-xs font-medium text-sale">{t('cart.onlyLeft', { count: line.available })}</p>}
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <QuantityInput small value={line.quantity} max={line.available} onChange={(q) => updateCartItem(locale, line.id, q)} />
                        <span className="w-24 text-right font-bold text-ink">{formatPrice(line.lineTotal)}</span>
                        <button type="button" onClick={() => removeCartItem(locale, line.id)} className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-sale" aria-label={t('cart.remove')}>
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href={path('/products')} className="inline-block text-sm font-semibold text-primary hover:underline">
                ← {t('cart.continue')}
              </Link>
            </div>

            <aside className="lg:sticky lg:top-36 lg:self-start">
              <div className="card space-y-5 p-5">
                <CouponInput summary={summary} />
                <Totals summary={summary} shippingKnown={summary.shippingFee === 0} />
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('begin_checkout', { value: summary.total })
                    router.visit(path('/checkout'))
                  }}
                  className="btn-primary btn-lg w-full"
                >
                  {t('cart.checkout')}
                </button>
                <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                  <ShieldCheck size={14} className="text-accent" /> {t('checkout.secure')}
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
      {summary.lines.length > 0 && coupons.length > 0 && <CouponStrip coupons={coupons} />}
    </StoreLayout>
  )
}
