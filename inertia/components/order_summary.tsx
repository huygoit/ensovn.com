import { useState } from 'react'
import { router } from '@inertiajs/react'
import { Tag, X } from 'lucide-react'
import { useI18n } from '~/hooks/use_i18n'
import { formatPrice } from '~/lib/format'
import type { CartSummaryData } from '~/types'

/**
 * Khối tổng tiền dùng chung cho giỏ hàng và thanh toán
 */
export function Totals({ summary, shippingKnown = true }: { summary: CartSummaryData; shippingKnown?: boolean }) {
  const { t } = useI18n()
  return (
    <dl className="space-y-2.5 text-sm">
      <div className="flex justify-between">
        <dt className="text-slate-500">{t('cart.subtotal')}</dt>
        <dd className="font-medium text-ink">{formatPrice(summary.subtotal)}</dd>
      </div>
      {summary.discount > 0 && (
        <div className="flex justify-between">
          <dt className="text-slate-500">{t('cart.discount')}</dt>
          <dd className="font-medium text-accent-dark">-{formatPrice(summary.discount)}</dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt className="text-slate-500">{t('cart.shipping')}</dt>
        <dd className="font-medium text-ink">
          {summary.shippingFee === 0 ? <span className="text-accent-dark">{t('common.free')}</span> : shippingKnown ? formatPrice(summary.shippingFee) : t('cart.shippingEstimate')}
        </dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-slate-200 pt-3">
        <dt className="font-semibold text-ink">{t('cart.total')}</dt>
        <dd className="text-right">
          <span className="text-2xl font-extrabold text-primary">{formatPrice(shippingKnown ? summary.total : summary.total - summary.shippingFee)}</span>
          <span className="block text-xs text-slate-400">{t('cart.vatIncluded')}</span>
        </dd>
      </div>
    </dl>
  )
}

export function CouponInput({ summary, only }: { summary: CartSummaryData; only?: string[] }) {
  const { t, path } = useI18n()
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)

  if (summary.coupon) {
    return (
      <div className="flex items-center justify-between gap-2 rounded-xl border border-accent/30 bg-accent-50 px-3 py-2.5 text-sm">
        <span className="flex min-w-0 items-center gap-2">
          <Tag size={16} className="shrink-0 text-accent-dark" />
          <span className="min-w-0">
            <span className="font-mono font-bold text-accent-dark">{summary.coupon.code}</span>
            <span className="block truncate text-xs text-slate-500">{summary.coupon.description}</span>
          </span>
        </span>
        <button
          type="button"
          onClick={() => router.delete(path('/cart/coupon'), { preserveScroll: true, only })}
          className="rounded-full p-1 text-slate-400 hover:bg-white hover:text-sale"
          aria-label={t('cart.removeCoupon')}
        >
          <X size={16} />
        </button>
      </div>
    )
  }

  function apply() {
    if (!code.trim()) return
    setBusy(true)
    router.post(path('/cart/coupon'), { code }, { preserveScroll: true, only, onFinish: () => setBusy(false), onSuccess: () => setCode('') })
  }

  // Không dùng <form> vì khối này nằm trong form thanh toán
  return (
    <div>
      <div className="flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              apply()
            }
          }}
          placeholder={t('cart.couponPlaceholder')}
          aria-label={t('cart.coupon')}
          className="input h-10 font-mono uppercase"
        />
        <button type="button" onClick={apply} disabled={busy || !code.trim()} className="btn-outline h-10 shrink-0 px-4">
          {t('cart.apply')}
        </button>
      </div>
      {summary.couponError && <p className="field-error">{t(summary.couponError.key, summary.couponError.data as Record<string, number>)}</p>}
    </div>
  )
}
