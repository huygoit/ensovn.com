import { useState } from 'react'
import { Link, router } from '@inertiajs/react'
import { ShoppingBag, Zap } from 'lucide-react'
import { ProductImage, Price, Stars } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { discountPercent } from '~/lib/format'
import { trackEvent } from '~/lib/analytics'
import type { ProductCardData } from '~/types'

export function addToCart(locale: string, variantId: number, quantity: number, onFinish?: () => void) {
  router.post(
    `/${locale}/cart/items`,
    { variantId, quantity },
    { preserveScroll: true, preserveState: true, onFinish }
  )
}

export default function ProductCard({ product, eager }: { product: ProductCardData; eager?: boolean }) {
  const { t, path, locale } = useI18n()
  const [adding, setAdding] = useState(false)
  const percent = discountPercent(product.price, product.compareAtPrice)
  const href = path(`/products/${product.slug}`)

  function add() {
    if (!product.variantId) return
    setAdding(true)
    trackEvent('add_to_cart', { id: product.id, name: product.name, price: product.price, quantity: 1 })
    addToCart(locale, product.variantId, 1, () => setAdding(false))
  }

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
      <Link href={href} className="relative block aspect-square overflow-hidden">
        <ProductImage src={product.image} alt={product.name} icon={product.icon} eager={eager} className="transition duration-500 group-hover:scale-105" />
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
          {product.flash && (
            <span className="badge bg-sale text-white">
              <Zap size={12} className="fill-current" /> Flash
            </span>
          )}
          {percent > 0 && <span className="badge bg-highlight text-ink">-{percent}%</span>}
          {product.type === 'bundle' && <span className="badge bg-accent text-white">Combo</span>}
        </div>
        {!product.inStock && (
          <div className="absolute inset-x-0 bottom-0 bg-ink/70 py-1.5 text-center text-xs font-semibold text-white">{t('common.outOfStock')}</div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {product.category && <p className="mb-1 text-[11px] font-semibold tracking-wide text-accent uppercase">{product.category}</p>}
        <h3 className="line-clamp-2 min-h-[2.6em] text-sm leading-snug font-semibold text-ink sm:text-[15px]">
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
          {product.ratingCount > 0 ? (
            <>
              <Stars value={product.ratingAvg} size={12} />
              <span>({product.ratingCount})</span>
            </>
          ) : product.soldCount > 0 ? (
            <span>{t('common.sold', { count: product.soldCount })}</span>
          ) : null}
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <Price price={product.price} compareAt={product.compareAtPrice} size="sm" />
          {product.inStock && (
            <button
              type="button"
              onClick={add}
              disabled={adding}
              className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-sm transition hover:bg-primary-dark disabled:opacity-60 sm:size-10"
              aria-label={t('product.addToCart')}
            >
              <ShoppingBag size={17} />
            </button>
          )}
        </div>
        {product.flash && (
          <div className="mt-2.5">
            <FlashProgress sold={product.flash.soldCount} limit={product.flash.quantityLimit} />
          </div>
        )}
      </div>
    </article>
  )
}

export function FlashProgress({ sold, limit }: { sold: number; limit: number }) {
  const { t } = useI18n()
  const percent = Math.min(100, Math.round((sold / Math.max(1, limit)) * 100))
  return (
    <div className="relative h-4 overflow-hidden rounded-full bg-sale/15">
      <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-sale" style={{ width: `${Math.max(percent, 8)}%` }} />
      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white [text-shadow:0_0_2px_rgba(0,0,0,.4)]">
        {t('product.flashSold', { sold, limit })}
      </span>
    </div>
  )
}

export function ProductGrid({ products, eagerCount = 0, columns = 'md:grid-cols-3 lg:grid-cols-4' }: { products: ProductCardData[]; eagerCount?: number; columns?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-5 ${columns}`}>
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} eager={i < eagerCount} />
      ))}
    </div>
  )
}
