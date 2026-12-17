import { useEffect, useState } from 'react'
import { Link, router, usePage } from '@inertiajs/react'
import { ShoppingBag, Trash2, Truck } from 'lucide-react'
import { Drawer, EmptyState, ProductImage, QuantityInput, Skeleton } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { formatPrice } from '~/lib/format'
import type { CartSummaryData } from '~/types'

export function openCartDrawer() {
  window.dispatchEvent(new Event('cart:open'))
}

export function updateCartItem(locale: string, id: number, quantity: number, only?: string[]) {
  router.patch(`/${locale}/cart/items/${id}`, { quantity }, { preserveScroll: true, preserveState: true, only })
}

export function removeCartItem(locale: string, id: number, only?: string[]) {
  router.delete(`/${locale}/cart/items/${id}`, { preserveScroll: true, preserveState: true, only })
}

export function FreeShippingBar({ summary }: { summary: CartSummaryData }) {
  const { t } = useI18n()
  if (!summary.freeShippingThreshold) return null
  const reached = summary.freeShippingRemaining <= 0
  const percent = Math.min(100, ((summary.subtotal - summary.discount) / summary.freeShippingThreshold) * 100)
  return (
    <div className="rounded-xl bg-accent-50 p-3">
      <p className="flex items-center gap-2 text-[13px] font-medium text-ink">
        <Truck size={16} className="shrink-0 text-accent" />
        {reached ? t('cart.freeShipReached') : t('cart.freeShipRemaining', { amount: formatPrice(summary.freeShippingRemaining) })}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
        <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

/**
 * Giỏ hàng nhanh trượt từ phải, dữ liệu tải lười qua partial reload
 */
export default function CartDrawer() {
  const { t, path, locale } = useI18n()
  const page = usePage()
  const summary = page.props.cartDrawer as CartSummaryData | undefined
  const flash = page.flash as { openCart?: boolean }
  const [open, setOpen] = useState(false)
  const only = ['cartDrawer', 'cartCount']

  useEffect(() => {
    const onOpen = () => {
      setOpen(true)
      router.reload({ only })
    }
    window.addEventListener('cart:open', onOpen)
    return () => window.removeEventListener('cart:open', onOpen)
  }, [])

  useEffect(() => {
    if (flash?.openCart) openCartDrawer()
  }, [flash])

  useEffect(() => router.on('navigate', () => setOpen(false)), [])

  return (
    <Drawer
      open={open}
      onClose={() => setOpen(false)}
      title={
        <span className="flex items-center gap-2">
          {t('cart.title')} {summary && summary.count > 0 && <span className="badge bg-primary-50 text-primary">{summary.count}</span>}
        </span>
      }
      footer={
        summary && summary.lines.length > 0 ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">{t('cart.subtotal')}</span>
              <span className="text-lg font-bold text-ink">{formatPrice(summary.subtotal - summary.discount)}</span>
            </div>
            <p className="text-xs text-slate-400">{t('cart.shippingEstimate')}</p>
            <div className="grid grid-cols-2 gap-2">
              <Link href={path('/cart')} className="btn-outline">
                {t('cart.viewCart')}
              </Link>
              <Link href={path('/checkout')} className="btn-primary">
                {t('cart.checkout')}
              </Link>
            </div>
          </div>
        ) : undefined
      }
    >
      {!summary ? (
        <div className="space-y-4 p-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-3">
              <Skeleton className="size-20" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : summary.lines.length === 0 ? (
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
      ) : (
        <div className="space-y-4 p-5">
          <FreeShippingBar summary={summary} />
          <ul className="divide-y divide-slate-100">
            {summary.lines.map((line) => (
              <li key={line.id} className="flex gap-3 py-4">
                <Link href={path(`/products/${line.slug}`)} className="size-20 shrink-0 overflow-hidden rounded-xl border border-slate-100">
                  <ProductImage src={line.image} alt={line.name} />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={path(`/products/${line.slug}`)} className="line-clamp-2 text-sm font-semibold text-ink hover:text-primary">
                    {line.name}
                  </Link>
                  {line.variantLabel && <p className="mt-0.5 text-xs text-slate-500">{line.variantLabel}</p>}
                  {line.flashQuantity > 0 && line.flashQuantity < line.quantity && (
                    <p className="mt-0.5 text-[11px] text-sale">{t('cart.flashNote', { count: line.flashQuantity })}</p>
                  )}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <QuantityInput small value={line.quantity} max={line.available} onChange={(q) => updateCartItem(locale, line.id, q, only)} />
                    <span className="text-sm font-bold text-ink">{formatPrice(line.lineTotal)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeCartItem(locale, line.id, only)}
                  className="self-start rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-sale"
                  aria-label={t('cart.remove')}
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Drawer>
  )
}
