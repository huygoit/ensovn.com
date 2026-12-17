import { Check, Package } from 'lucide-react'
import { ProductImage } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { formatDate, formatPrice } from '~/lib/format'

export type OrderData = {
  code: string
  status: string
  paymentMethod: string
  paymentStatus: string
  customerName: string
  email: string
  phone: string
  address: string
  note: string | null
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
  canCancel: boolean
  canPay: boolean
  canReturn: boolean
  createdAt: string
  items: { name: string; variantLabel: string | null; sku: string; image: string | null; unitPrice: number; quantity: number; lineTotal: number }[]
  histories: { status: string; note: string | null; createdAt: string }[]
}

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-sky-100 text-sky-800',
  shipping: 'bg-indigo-100 text-indigo-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-slate-200 text-slate-600',
  failed_delivery: 'bg-rose-100 text-rose-700',
  returned: 'bg-slate-200 text-slate-600',
}

export function StatusBadge({ status }: { status: string }) {
  const { t } = useI18n()
  return <span className={`badge ${STATUS_STYLES[status] ?? 'bg-slate-100'}`}>{t(`order.statuses.${status}`)}</span>
}

const FLOW = ['pending', 'confirmed', 'shipping', 'delivered']

export function OrderProgress({ order }: { order: OrderData }) {
  const { t } = useI18n()
  const current = FLOW.indexOf(order.status)
  if (current === -1) return null
  return (
    <ol className="grid grid-cols-4 gap-1">
      {FLOW.map((status, i) => (
        <li key={status} className="flex flex-col items-center text-center">
          <div className="flex w-full items-center">
            <span className={`h-0.5 flex-1 ${i === 0 ? 'bg-transparent' : i <= current ? 'bg-primary' : 'bg-slate-200'}`} />
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-full ${i <= current ? 'bg-primary text-white' : 'bg-slate-200 text-slate-400'}`}>
              {i < current ? <Check size={16} /> : <Package size={15} />}
            </span>
            <span className={`h-0.5 flex-1 ${i === FLOW.length - 1 ? 'bg-transparent' : i < current ? 'bg-primary' : 'bg-slate-200'}`} />
          </div>
          <span className={`mt-1.5 text-[11px] font-medium sm:text-xs ${i <= current ? 'text-ink' : 'text-slate-400'}`}>{t(`order.statuses.${status}`)}</span>
        </li>
      ))}
    </ol>
  )
}

export default function OrderDetail({ order }: { order: OrderData }) {
  const { t, locale } = useI18n()
  return (
    <div className="space-y-5">
      <div className="card p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500">{t('order.code')}</p>
            <p className="font-mono text-lg font-bold text-ink">{order.code}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={order.status} />
            <span className={`badge ${order.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
              {t(`order.methods.${order.paymentMethod}`)} · {t(`order.paymentStatuses.${order.paymentStatus}`)}
            </span>
          </div>
        </div>
        <OrderProgress order={order} />
        {order.trackingCode && (
          <p className="mt-4 rounded-xl bg-mist px-4 py-2.5 text-sm">
            {t('order.tracking')}: <span className="font-mono font-semibold text-ink">{order.trackingCode}</span> {order.shippingCarrier && `(${order.shippingCarrier})`}
          </p>
        )}
      </div>

      <div className="card divide-y divide-slate-100">
        {order.items.map((item, i) => (
          <div key={i} className="flex gap-3 p-4">
            <span className="size-16 shrink-0 overflow-hidden rounded-xl border border-slate-100">
              <ProductImage src={item.image} alt={item.name} />
            </span>
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-semibold text-ink">{item.name}</p>
              {item.variantLabel && <p className="text-slate-500">{item.variantLabel}</p>}
              <p className="text-slate-500">
                {formatPrice(item.unitPrice)} × {item.quantity}
              </p>
            </div>
            <p className="text-sm font-bold text-ink">{formatPrice(item.lineTotal)}</p>
          </div>
        ))}
        <dl className="space-y-2 p-4 text-sm">
          <Row label={t('cart.subtotal')} value={formatPrice(order.subtotal)} />
          {order.discount > 0 && <Row label={`${t('cart.discount')}${order.couponCode ? ` (${order.couponCode})` : ''}`} value={`-${formatPrice(order.discount)}`} />}
          <Row label={t('cart.shipping')} value={order.shippingFee ? formatPrice(order.shippingFee) : t('common.free')} />
          <div className="flex justify-between border-t border-slate-100 pt-2 text-base font-bold">
            <dt>{t('cart.total')}</dt>
            <dd className="text-primary">{formatPrice(order.total)}</dd>
          </div>
        </dl>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="card p-5 text-sm">
          <h3 className="mb-2 font-bold">{t('order.receiver')}</h3>
          <p className="font-medium text-ink">{order.customerName}</p>
          <p className="text-slate-600">{order.phone}</p>
          <p className="text-slate-600">{order.email}</p>
          <p className="mt-2 text-slate-600">{order.address}</p>
          {order.note && <p className="mt-2 text-slate-500 italic">“{order.note}”</p>}
          {order.vatRequested && (
            <p className="mt-2 text-slate-600">
              VAT: {order.vatCompanyName} · {order.vatTaxCode}
            </p>
          )}
        </div>
        <div className="card p-5 text-sm">
          <h3 className="mb-3 font-bold">{t('order.timeline')}</h3>
          <ol className="relative space-y-3 border-l-2 border-slate-100 pl-4">
            {[...order.histories].reverse().map((h, i) => (
              <li key={i}>
                <span className={`absolute -left-[7px] mt-1 size-3 rounded-full ${i === 0 ? 'bg-primary' : 'bg-slate-300'}`} />
                <p className="font-medium text-ink">{t(`order.statuses.${h.status}`)}</p>
                <p className="text-xs text-slate-400">{formatDate(h.createdAt, locale, true)}</p>
                {h.note && <p className="text-xs text-slate-500">{h.note}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-ink">{value}</dd>
    </div>
  )
}
