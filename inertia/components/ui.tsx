import { useEffect, type ReactNode } from 'react'
import { Link } from '@inertiajs/react'
import {
  Archive,
  Car,
  ChevronLeft,
  ChevronRight,
  CookingPot,
  Footprints,
  Minus,
  Package,
  Plus,
  Refrigerator,
  Shirt,
  Star,
  X,
  type LucideIcon,
} from 'lucide-react'
import { formatPrice } from '~/lib/format'
import { useI18n } from '~/hooks/use_i18n'

const ICONS: Record<string, LucideIcon> = {
  'refrigerator': Refrigerator,
  'cooking-pot': CookingPot,
  'shirt': Shirt,
  'footprints': Footprints,
  'archive': Archive,
  'car': Car,
  'package': Package,
}

export function CategoryIcon({ name, size = 24, className }: { name?: string | null; size?: number; className?: string }) {
  const Icon = ICONS[name ?? ''] ?? Package
  return <Icon size={size} strokeWidth={1.6} className={className} />
}

/**
 * Ảnh sản phẩm, chưa có ảnh thì hiển thị ô màu thương hiệu kèm biểu tượng không gian
 */
export function ProductImage(props: { src: string | null; alt: string; icon?: string | null; className?: string; eager?: boolean }) {
  if (props.src) {
    return (
      <img
        src={props.src}
        alt={props.alt}
        loading={props.eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${props.className ?? ''}`}
      />
    )
  }
  return (
    <div
      role="img"
      aria-label={props.alt}
      className={`@container relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50 ${props.className ?? ''}`}
    >
      <div className="absolute -right-6 -bottom-6 size-2/3 rounded-full bg-primary/5" />
      <div className="absolute -top-4 -left-4 size-1/3 rounded-full bg-accent/10" />
      <div className="relative flex w-full flex-col items-center gap-2 text-primary">
        {/* Khung thu nhỏ theo kích thước ô chứa để dùng được cả ở ảnh nhỏ trong giỏ hàng */}
        <div className="flex aspect-square w-[45%] max-w-20 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-primary/10">
          <CategoryIcon name={props.icon} className="size-1/2" />
        </div>
        <span className="text-[11px] font-extrabold tracking-[0.25em] text-primary/70 @max-[8rem]:hidden">ENSO</span>
      </div>
    </div>
  )
}

export function Price({ price, compareAt, size = 'md' }: { price: number; compareAt?: number | null; size?: 'sm' | 'md' | 'lg' }) {
  const main = { sm: 'text-[15px]', md: 'text-lg', lg: 'text-3xl' }[size]
  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <span className={`${main} font-bold ${compareAt ? 'text-sale' : 'text-ink'}`}>{formatPrice(price)}</span>
      {compareAt ? <span className="text-[13px] text-slate-400 line-through">{formatPrice(compareAt)}</span> : null}
    </div>
  )
}

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}
        />
      ))}
    </span>
  )
}

export function Field(props: { label?: string; error?: string; hint?: string; htmlFor?: string; children: ReactNode; className?: string }) {
  return (
    <div className={props.className}>
      {props.label && (
        <label className="label" htmlFor={props.htmlFor}>
          {props.label}
        </label>
      )}
      {props.children}
      {props.error ? (
        <p className="field-error">{props.error}</p>
      ) : props.hint ? (
        <p className="mt-1 text-[13px] text-slate-500">{props.hint}</p>
      ) : null}
    </div>
  )
}

export function QuantityInput(props: { value: number; max?: number; onChange: (value: number) => void; small?: boolean }) {
  const max = Math.max(1, Math.min(99, props.max ?? 99))
  const size = props.small ? 'h-8 w-8' : 'h-11 w-11'
  return (
    <div className="inline-flex items-center rounded-full border border-slate-300 bg-white">
      <button
        type="button"
        className={`${size} flex items-center justify-center rounded-full text-ink hover:bg-slate-100 disabled:opacity-30`}
        onClick={() => props.onChange(props.value - 1)}
        disabled={props.value <= 1}
        aria-label="-"
      >
        <Minus size={16} />
      </button>
      <input
        type="number"
        inputMode="numeric"
        value={props.value}
        min={1}
        max={max}
        onChange={(e) => props.onChange(Math.max(1, Math.min(max, Number(e.target.value) || 1)))}
        className={`${props.small ? 'w-8 text-sm' : 'w-10'} [appearance:textfield] bg-transparent text-center font-semibold text-ink outline-none [&::-webkit-inner-spin-button]:appearance-none`}
        aria-label="quantity"
      />
      <button
        type="button"
        className={`${size} flex items-center justify-center rounded-full text-ink hover:bg-slate-100 disabled:opacity-30`}
        onClick={() => props.onChange(props.value + 1)}
        disabled={props.value >= max}
        aria-label="+"
      >
        <Plus size={16} />
      </button>
    </div>
  )
}

/**
 * Ngăn kéo trượt từ cạnh màn hình, dùng cho giỏ hàng nhanh, menu mobile, bộ lọc
 */
export function Drawer(props: { open: boolean; onClose: () => void; side?: 'left' | 'right'; title: ReactNode; children: ReactNode; footer?: ReactNode }) {
  const { t } = useI18n()
  const side = props.side ?? 'right'

  useEffect(() => {
    if (!props.open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && props.onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [props.open])

  return (
    <div className={`fixed inset-0 z-50 ${props.open ? '' : 'pointer-events-none'}`} aria-hidden={!props.open}>
      <div
        className={`absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-300 ${props.open ? 'opacity-100' : 'opacity-0'}`}
        onClick={props.onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        className={`absolute top-0 ${side === 'right' ? 'right-0' : 'left-0'} flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          props.open ? 'translate-x-0' : side === 'right' ? 'translate-x-full' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-5">
          <div className="text-lg font-bold text-ink">{props.title}</div>
          <button type="button" onClick={props.onClose} className="-mr-2 rounded-full p-2 hover:bg-slate-100" aria-label={t('common.close')}>
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{props.children}</div>
        {props.footer && <div className="shrink-0 border-t border-slate-100 p-5">{props.footer}</div>}
      </aside>
    </div>
  )
}

export function Modal(props: { open: boolean; onClose: () => void; title: ReactNode; children: ReactNode; wide?: boolean }) {
  const { t } = useI18n()
  useEffect(() => {
    if (!props.open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && props.onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [props.open])

  if (!props.open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-ink/40" onClick={props.onClose} />
      <div
        role="dialog"
        aria-modal="true"
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl ${props.wide ? 'sm:max-w-2xl' : 'sm:max-w-md'}`}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="text-lg font-bold">{props.title}</h2>
          <button type="button" onClick={props.onClose} className="-mt-1 -mr-2 rounded-full p-2 hover:bg-slate-100" aria-label={t('common.close')}>
            <X size={20} />
          </button>
        </div>
        {props.children}
      </div>
    </div>
  )
}

export function SectionHeading(props: { title: string; subtitle?: string; href?: string; action?: ReactNode }) {
  const { t } = useI18n()
  return (
    <div className="mb-5 flex items-end justify-between gap-4 sm:mb-7">
      <div>
        <h2 className="text-xl font-extrabold tracking-tight sm:text-[28px]">{props.title}</h2>
        {props.subtitle && <p className="mt-1 text-sm text-slate-500 sm:text-[15px]">{props.subtitle}</p>}
      </div>
      {props.action}
      {props.href && (
        <Link href={props.href} className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline">
          {t('common.viewAll')} <ChevronRight size={16} />
        </Link>
      )}
    </div>
  )
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="breadcrumb" className="scrollbar-none overflow-x-auto py-3 text-[13px] text-slate-500 sm:py-4">
      <ol className="flex items-center gap-1.5 whitespace-nowrap">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={14} className="text-slate-300" />}
            {item.href ? (
              <Link href={item.href} className="hover:text-primary">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function EmptyState(props: { icon: ReactNode; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-4 py-16 text-center">
      <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-primary-50 text-primary">{props.icon}</div>
      <h3 className="text-lg font-bold">{props.title}</h3>
      {props.text && <p className="mt-1 max-w-sm text-sm text-slate-500">{props.text}</p>}
      {props.action && <div className="mt-6">{props.action}</div>}
    </div>
  )
}

export type PaginationMeta = { currentPage: number; lastPage: number }

export function Pagination({ meta, hrefFor }: { meta: PaginationMeta; hrefFor: (page: number) => string }) {
  const { t } = useI18n()
  if (meta.lastPage <= 1) return null
  const pages = Array.from({ length: meta.lastPage }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === meta.lastPage || Math.abs(p - meta.currentPage) <= 1
  )
  return (
    <nav className="mt-10 flex items-center justify-center gap-1.5" aria-label="pagination">
      {meta.currentPage > 1 && (
        <Link href={hrefFor(meta.currentPage - 1)} className="btn-ghost btn-sm" aria-label={t('common.prev')} preserveScroll={false}>
          <ChevronLeft size={16} />
        </Link>
      )}
      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-1.5">
          {i > 0 && p - pages[i - 1] > 1 && <span className="px-1 text-slate-400">…</span>}
          <Link
            href={hrefFor(p)}
            className={`flex size-9 items-center justify-center rounded-full text-sm font-semibold ${
              p === meta.currentPage ? 'bg-primary text-white' : 'text-ink hover:bg-slate-100'
            }`}
            aria-current={p === meta.currentPage ? 'page' : undefined}
          >
            {p}
          </Link>
        </span>
      ))}
      {meta.currentPage < meta.lastPage && (
        <Link href={hrefFor(meta.currentPage + 1)} className="btn-ghost btn-sm" aria-label={t('common.next')}>
          <ChevronRight size={16} />
        </Link>
      )}
    </nav>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-slate-100 ${className ?? ''}`} />
}
