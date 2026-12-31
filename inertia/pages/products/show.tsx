import { useEffect, useState, type MouseEvent } from 'react'
import { Link, router, useForm, usePage } from '@inertiajs/react'
import { BadgeCheck, Bell, CalendarClock, Heart, ImagePlus, MessageCircleQuestion, QrCode, Share2, ShoppingBag, Star, Truck, Undo2, Zap } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import Countdown from '~/components/countdown'
import Turnstile from '~/components/turnstile'
import ProductCard, { addToCart, FlashProgress, ProductGrid } from '~/components/product_card'
import { Breadcrumbs, Field, Modal, Price, ProductImage, QuantityInput, SectionHeading, Stars } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { discountPercent, formatDate, formatPrice } from '~/lib/format'
import { trackEvent } from '~/lib/analytics'
import type { FlashPrice, ProductCardData } from '~/types'

type Variant = { id: number; label: string; sku: string; price: number; regularPrice: number; compareAtPrice: number | null; stock: number; isDefault: boolean; flash: FlashPrice | null }
type ReviewData = { id: number; authorName: string; rating: number; content: string | null; images: { thumb: string; full: string }[]; isVerifiedPurchase: boolean; adminReply: string | null; createdAt: string }
type Props = {
  product: {
    id: number
    type: string
    name: string
    slug: string
    shortDescription: string
    shortDescriptionHtml: string
    descriptionHtml: string
    usageHtml: string
    metaTitle: string
    metaDescription: string
    specs: { label: string; value: string }[]
    category: { name: string; slug: string; icon: string } | null
    icon: string
    images: { thumb: string; medium: string; large: string }[]
    ratingAvg: number
    ratingCount: number
    soldCount: number
    dryIntervalDays: number | null
    variants: Variant[]
    bundleParts: { quantity: number; variantLabel: string; product: ProductCardData }[]
  }
  alternates: Record<string, string>
  reviews: ReviewData[]
  distribution: { star: number; count: number }[]
  questions: { id: number; authorName: string; question: string; answer: string | null; answeredAt: string | null }[]
  related: ProductCardData[]
  boughtTogether: ProductCardData[]
  wishlisted: boolean
  canReview: boolean
  shipping: { estimatedDays: string; returnWindowDays: number }
}

const RECENT_KEY = 'enso_recent'

export default function ProductShow(props: Props) {
  const { product } = props
  const { t, path, locale } = useI18n()
  const { appUrl, freeShippingThreshold, user } = usePage().props
  const [variant, setVariant] = useState<Variant>(product.variants.find((v) => v.isDefault) ?? product.variants[0])
  const [quantity, setQuantity] = useState(1)
  const [adding, setAdding] = useState(false)
  const [recent, setRecent] = useState<ProductCardData[]>([])
  const percent = discountPercent(variant.price, variant.compareAtPrice)
  const inStock = variant.stock > 0

  useEffect(() => {
    setVariant(product.variants.find((v) => v.isDefault) ?? product.variants[0])
    setQuantity(1)
    trackEvent('view_item', { id: product.id, name: product.name, price: variant.price })

    // Lưu sản phẩm đã xem gần đây vào trình duyệt
    const card: ProductCardData = {
      id: product.id, type: product.type, slug: product.slug, name: product.name, shortDescription: product.shortDescription,
      category: product.category?.name ?? null, icon: product.icon, image: product.images[0]?.thumb ?? null, hoverImage: null,
      variantId: variant.id, variantCount: product.variants.length, price: variant.price, compareAtPrice: variant.compareAtPrice,
      flash: null, ratingAvg: product.ratingAvg, ratingCount: product.ratingCount, soldCount: product.soldCount, inStock,
    }
    const stored: ProductCardData[] = JSON.parse(localStorage.getItem(`${RECENT_KEY}_${locale}`) || '[]')
    setRecent(stored.filter((p) => p.id !== product.id).slice(0, 4))
    localStorage.setItem(`${RECENT_KEY}_${locale}`, JSON.stringify([card, ...stored.filter((p) => p.id !== product.id)].slice(0, 9)))
  }, [product.id])

  function add(buyNow = false) {
    setAdding(true)
    trackEvent('add_to_cart', { id: product.id, name: product.name, price: variant.price, quantity })
    if (buyNow) {
      router.post(path('/cart/items'), { variantId: variant.id, quantity, buyNow: true }, { onFinish: () => setAdding(false) })
    } else {
      addToCart(locale, variant.id, quantity, () => setAdding(false))
    }
  }

  function share() {
    const url = location.href
    if (navigator.share) navigator.share({ title: product.name, url }).catch(() => {})
    else navigator.clipboard?.writeText(url)
  }

  const breadcrumbs = [
    { label: t('common.home'), href: path('/') },
    ...(product.category ? [{ label: product.category.name, href: path(`/products/${product.category.slug}`) }] : []),
    { label: product.name, href: path(`/products/${product.slug}`) },
  ]

  return (
    <StoreLayout hideMobileNav>
      <Seo
        title={product.metaTitle || product.name}
        description={product.metaDescription || product.shortDescription}
        image={product.images[0]?.large}
        type="product"
        alternates={props.alternates}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            'name': product.name,
            'url': appUrl + props.alternates[locale],
            'description': product.shortDescription,
            'image': product.images.length ? product.images.map((i) => appUrl + i.large) : [`${appUrl.replace(/\/$/, '')}/images/logo-enso.png`],
            'brand': { '@type': 'Brand', 'name': 'Enso' },
            'sku': variant.sku,
            'offers': product.variants.map((v) => ({
              '@type': 'Offer',
              'sku': v.sku,
              'price': v.price,
              'priceCurrency': 'VND',
              'availability': v.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
              'itemCondition': 'https://schema.org/NewCondition',
              'seller': { '@type': 'Organization', 'name': 'Enso' },
              'url': appUrl + props.alternates[locale],
            })),
            ...(product.ratingCount > 0 ? { aggregateRating: { '@type': 'AggregateRating', 'ratingValue': product.ratingAvg, 'reviewCount': product.ratingCount } } : {}),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            'itemListElement': breadcrumbs.map((b, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': b.label, ...(b.href ? { item: appUrl + b.href } : {}) })),
          },
        ]}
      />

      <div className="container-page">
        <Breadcrumbs items={breadcrumbs} />

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          <Gallery images={product.images} name={product.name} icon={product.icon} badge={percent > 0 ? `-${percent}%` : null} />

          <div>
            {product.category && (
              <Link href={path(`/products/${product.category.slug}`)} className="text-xs font-bold tracking-wide text-accent uppercase hover:underline">
                {product.category.name}
              </Link>
            )}
            <h1 className="mt-1.5 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{product.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
              {product.ratingCount > 0 ? (
                <a href="#reviews" className="flex items-center gap-1.5 hover:text-primary">
                  <Stars value={product.ratingAvg} /> <span className="font-semibold text-ink">{product.ratingAvg.toFixed(1)}</span> ({t('common.reviews', { count: product.ratingCount })})
                </a>
              ) : (
                <span>{t('common.noReviews')}</span>
              )}
              {product.soldCount > 0 && <span>{t('common.sold', { count: product.soldCount })}</span>}
              <span>SKU: {variant.sku}</span>
            </div>

            {variant.flash && (
              <div className="mt-5 overflow-hidden rounded-2xl bg-gradient-to-r from-sale to-orange-400 p-3.5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-lg font-extrabold italic">
                    <Zap size={20} className="fill-highlight text-highlight" /> FLASH SALE
                  </span>
                  <span className="flex items-center gap-2 text-sm">
                    {t('home.endsIn')} <Countdown endsAt={variant.flash.endsAt} onEnd={() => router.reload()} />
                  </span>
                </div>
                <div className="mt-2.5">
                  <FlashProgress sold={variant.flash.soldCount} limit={variant.flash.quantityLimit} />
                </div>
              </div>
            )}

            <div className="mt-5 rounded-2xl bg-mist p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-3">
                <Price price={variant.price} compareAt={variant.compareAtPrice} size="lg" />
                {percent > 0 && <span className="badge bg-highlight text-ink">-{percent}%</span>}
              </div>
              {variant.compareAtPrice && (
                <p className="mt-1 text-sm font-medium text-accent-dark">{t('product.save', { amount: formatPrice(variant.compareAtPrice - variant.price) })}</p>
              )}
              {variant.flash && <p className="mt-1 text-xs text-slate-500">{t('product.flashLimit', { count: variant.flash.perOrderLimit })}</p>}
            </div>

            {product.shortDescriptionHtml && (
              <div className="prose-enso mt-5 text-slate-600" dangerouslySetInnerHTML={{ __html: product.shortDescriptionHtml }} />
            )}

            {product.variants.length > 1 && (
              <div className="mt-6">
                <p className="mb-2.5 text-sm font-semibold text-ink">{t('product.option')}</p>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setVariant(v)
                        setQuantity(1)
                      }}
                      aria-pressed={v.id === variant.id}
                      className={`relative rounded-xl border-2 px-4 py-2.5 text-left text-sm transition ${v.id === variant.id ? 'border-primary bg-primary-50' : 'border-slate-200 hover:border-slate-300'} ${v.stock <= 0 ? 'opacity-50' : ''}`}
                    >
                      <span className="block font-semibold text-ink">{v.label}</span>
                      <span className="text-[13px] text-slate-500">{formatPrice(v.price)}</span>
                      {v.flash && <Zap size={14} className="absolute top-1.5 right-1.5 fill-sale text-sale" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {inStock ? (
              <div className="mt-6">
                <div className="flex items-center gap-4">
                  <QuantityInput value={quantity} max={variant.stock} onChange={setQuantity} />
                  {variant.stock <= 10 && <span className="text-sm font-medium text-sale">{t('cart.onlyLeft', { count: variant.stock })}</span>}
                </div>
                <div className="mt-4 hidden gap-3 sm:flex">
                  <button type="button" onClick={() => add()} disabled={adding} className="btn-outline btn-lg flex-1 border-primary text-primary">
                    <ShoppingBag size={19} /> {t('product.addToCart')}
                  </button>
                  <button type="button" onClick={() => add(true)} disabled={adding} className="btn-primary btn-lg flex-1">
                    {t('product.buyNow')}
                  </button>
                </div>
              </div>
            ) : (
              <StockNotify variantId={variant.id} />
            )}

            <div className="mt-4 flex gap-2">
              <WishlistButton productId={product.id} initial={props.wishlisted} loggedIn={Boolean(user)} />
              <button type="button" onClick={share} className="btn-ghost btn-sm">
                <Share2 size={16} /> {t('common.share')}
              </button>
            </div>

            <ul className="mt-6 grid gap-3 rounded-2xl border border-slate-200 p-4 text-sm sm:grid-cols-2">
              <Perk icon={<Truck size={18} />}>{t('product.shippingInfo', { days: props.shipping.estimatedDays })}</Perk>
              <Perk icon={<BadgeCheck size={18} />}>{t('product.freeShippingInfo', { amount: formatPrice(freeShippingThreshold) })}</Perk>
              <Perk icon={<Undo2 size={18} />}>{t('product.returnInfo', { days: props.shipping.returnWindowDays })}</Perk>
              {product.dryIntervalDays && <Perk icon={<CalendarClock size={18} />}>{t('product.careInfo')}</Perk>}
            </ul>
          </div>
        </div>

        {product.bundleParts.length > 0 && (
          <section className="mt-12">
            <SectionHeading title={t('product.bundleIncludes')} />
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
              {product.bundleParts.map((part) => (
                <div key={part.product.id} className="relative">
                  <ProductCard product={part.product} />
                  <span className="badge absolute top-2.5 right-2.5 z-10 bg-ink text-white">x{part.quantity}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="min-w-0 space-y-12">
            <nav className="scrollbar-none sticky top-16 z-10 -mx-4 flex gap-1 overflow-x-auto border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:top-32">
              {[
                ['description', t('product.description')],
                ...(product.usageHtml ? [['usage', t('product.usage')]] : []),
                ...(product.specs.length ? [['specs', t('product.specs')]] : []),
                ['reviews', `${t('product.reviews')} (${product.ratingCount})`],
                ['questions', t('product.questions')],
              ].map(([id, label]) => (
                <a key={id} href={`#${id}`} className="shrink-0 border-b-2 border-transparent px-3 py-3 text-sm font-semibold text-slate-500 hover:border-primary hover:text-primary">
                  {label}
                </a>
              ))}
            </nav>

            <section id="description" className="scroll-mt-32">
              <h2 className="mb-4 text-xl font-bold">{t('product.description')}</h2>
              <div className="prose-enso" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
            </section>

            {product.usageHtml && (
              <section id="usage" className="scroll-mt-32">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h2 className="text-xl font-bold">{t('product.usage')}</h2>
                  <Link href={path(`/guide/${product.slug}`)} className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    <QrCode size={16} /> {t('product.guideQr')}
                  </Link>
                </div>
                <div className="prose-enso rounded-2xl bg-accent-50 p-5 sm:p-6" dangerouslySetInnerHTML={{ __html: product.usageHtml }} />
              </section>
            )}

            {product.specs.length > 0 && (
              <section id="specs" className="scroll-mt-32">
                <h2 className="mb-4 text-xl font-bold">{t('product.specs')}</h2>
                <dl className="overflow-hidden rounded-2xl border border-slate-200">
                  {product.specs.map((s, i) => (
                    <div key={i} className="grid grid-cols-[40%_1fr] text-sm odd:bg-mist sm:grid-cols-[30%_1fr]">
                      <dt className="px-4 py-3 font-medium text-slate-500">{s.label}</dt>
                      <dd className="px-4 py-3 text-ink">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <Reviews {...props} />
            <Questions productId={product.id} questions={props.questions} />
          </div>

          {props.boughtTogether.length > 0 && (
            <aside className="lg:sticky lg:top-36 lg:self-start">
              <h2 className="mb-4 text-lg font-bold">{t('product.boughtTogether')}</h2>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
                {props.boughtTogether.map((p) => (
                  <MiniCard key={p.id} product={p} />
                ))}
              </div>
            </aside>
          )}
        </div>

        {props.related.length > 0 && (
          <section className="mt-14">
            <SectionHeading title={t('product.related')} />
            <ProductGrid products={props.related} />
          </section>
        )}

        {recent.length > 0 && (
          <section className="mt-14">
            <SectionHeading title={t('product.recentlyViewed')} />
            <ProductGrid products={recent} />
          </section>
        )}
      </div>

      {/* Thanh mua hàng cố định trên mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
        {inStock ? (
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-slate-500">{variant.label}</p>
              <p className={`text-lg font-bold ${variant.compareAtPrice ? 'text-sale' : 'text-ink'}`}>{formatPrice(variant.price * quantity)}</p>
            </div>
            <button type="button" onClick={() => add()} disabled={adding} className="btn-outline h-12 border-primary px-4 text-primary" aria-label={t('product.addToCart')}>
              <ShoppingBag size={20} />
            </button>
            <button type="button" onClick={() => add(true)} disabled={adding} className="btn-primary h-12 flex-1">
              {t('product.buyNow')}
            </button>
          </div>
        ) : (
          <a href="#notify" className="btn-outline h-12 w-full">
            <Bell size={18} /> {t('product.notifyMe')}
          </a>
        )}
      </div>
    </StoreLayout>
  )
}

function Perk({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2.5 text-slate-600">
      <span className="text-primary">{icon}</span>
      {children}
    </li>
  )
}

/**
 * Thư viện ảnh: di chuột để phóng to, bấm để xem toàn màn hình
 */
function Gallery({ images, name, icon, badge }: { images: Props['product']['images']; name: string; icon: string; badge: string | null }) {
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)
  const [lightbox, setLightbox] = useState(false)
  const current = images[active]

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    setZoom({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 })
  }

  return (
    <div className="lg:sticky lg:top-36 lg:self-start">
      <div
        className="relative aspect-square cursor-zoom-in overflow-hidden rounded-3xl border border-slate-200 bg-white"
        onMouseMove={current ? onMove : undefined}
        onMouseLeave={() => setZoom(null)}
        onClick={() => current && setLightbox(true)}
      >
        {current ? (
          <img
            src={current.medium}
            srcSet={`${current.medium} 800w, ${current.large} 1200w`}
            sizes="(min-width: 1024px) 600px, 100vw"
            alt={name}
            className="h-full w-full object-cover transition-transform duration-200"
            style={zoom ? { transform: 'scale(2)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          />
        ) : (
          <ProductImage src={null} alt={name} icon={icon} />
        )}
        {badge && <span className="badge absolute top-4 left-4 bg-highlight text-sm text-ink">{badge}</span>}
      </div>
      {images.length > 1 && (
        <div className="scrollbar-none mt-3 flex gap-2.5 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={img.thumb}
              type="button"
              onClick={() => setActive(i)}
              className={`size-16 shrink-0 overflow-hidden rounded-xl border-2 sm:size-20 ${i === active ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'}`}
            >
              <img src={img.thumb} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
      {lightbox && current && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4" onClick={() => setLightbox(false)}>
          <img src={current.large} alt={name} className="max-h-full max-w-full rounded-2xl" />
        </div>
      )}
    </div>
  )
}

function WishlistButton({ productId, initial, loggedIn }: { productId: number; initial: boolean; loggedIn: boolean }) {
  const { t, path } = useI18n()
  const [active, setActive] = useState(initial)
  useEffect(() => setActive(initial), [initial])

  function toggle() {
    if (!loggedIn) return router.visit(path(`/login?next=${encodeURIComponent(location.pathname)}`))
    setActive(!active)
    router.post(path(`/wishlist/${productId}`), {}, { preserveScroll: true, preserveState: true, only: ['wishlisted'] })
  }

  return (
    <button type="button" onClick={toggle} className={`btn-ghost btn-sm ${active ? 'text-sale' : ''}`} aria-pressed={active}>
      <Heart size={16} className={active ? 'fill-current' : ''} /> {active ? t('product.removeWishlist') : t('product.addWishlist')}
    </button>
  )
}

function StockNotify({ variantId }: { variantId: number }) {
  const { t, path } = useI18n()
  const { user } = usePage().props
  const form = useForm({ email: user?.email ?? '', variantId })
  const [done, setDone] = useState(false)
  useEffect(() => form.setData('variantId', variantId), [variantId])

  return (
    <div id="notify" className="mt-6 scroll-mt-32 rounded-2xl border border-slate-200 p-4">
      <p className="badge bg-slate-100 text-slate-600">{t('common.outOfStock')}</p>
      {done ? (
        <p className="mt-3 text-sm font-medium text-accent-dark">{t('product.notifyDone')}</p>
      ) : (
        <form
          className="mt-3"
          onSubmit={(e) => {
            e.preventDefault()
            form.post(path('/stock-notifications'), { preserveScroll: true, onSuccess: () => setDone(true) })
          }}
        >
          <p className="mb-2 text-sm text-slate-600">{t('product.notifyMeHint')}</p>
          <div className="flex gap-2">
            <input type="email" required value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} className="input" placeholder="email@example.com" aria-label="email" />
            <button type="submit" disabled={form.processing} className="btn-primary shrink-0">
              <Bell size={16} /> {t('product.notifyMe')}
            </button>
          </div>
          {form.errors.email && <p className="field-error">{form.errors.email}</p>}
        </form>
      )}
    </div>
  )
}

function MiniCard({ product }: { product: ProductCardData }) {
  const { path, t, locale } = useI18n()
  return (
    <div className="card flex items-center gap-3 p-2.5">
      <Link href={path(`/products/${product.slug}`)} className="size-16 shrink-0 overflow-hidden rounded-xl">
        <ProductImage src={product.image} alt={product.name} icon={product.icon} />
      </Link>
      <div className="min-w-0 flex-1">
        <Link href={path(`/products/${product.slug}`)} className="line-clamp-2 text-[13px] leading-snug font-semibold text-ink hover:text-primary">
          {product.name}
        </Link>
        <p className="mt-0.5 text-sm font-bold text-primary">{formatPrice(product.price)}</p>
      </div>
      {product.inStock && product.variantId && (
        <button type="button" onClick={() => addToCart(locale, product.variantId!, 1)} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary hover:bg-primary hover:text-white" aria-label={t('product.addToCart')}>
          <ShoppingBag size={16} />
        </button>
      )}
    </div>
  )
}

function Reviews({ product, reviews, distribution, canReview }: Props) {
  const { t, path, locale } = useI18n()
  const { user } = usePage().props
  const [open, setOpen] = useState(false)
  const form = useForm<{ rating: number; content: string; images: File[] }>({ rating: 5, content: '', images: [] })
  const total = distribution.reduce((sum, d) => sum + d.count, 0)

  return (
    <section id="reviews" className="scroll-mt-32">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">{t('product.reviews')}</h2>
        {canReview ? (
          <button type="button" onClick={() => setOpen(true)} className="btn-primary btn-sm">
            <Star size={15} /> {t('product.writeReview')}
          </button>
        ) : (
          !user && (
            <Link href={path(`/login?next=${encodeURIComponent(path(`/products/${product.slug}`))}`)} className="text-sm font-semibold text-primary hover:underline">
              {t('product.writeReview')}
            </Link>
          )
        )}
      </div>

      {total > 0 && (
        <div className="mb-6 grid gap-6 rounded-2xl bg-mist p-5 sm:grid-cols-[auto_1fr]">
          <div className="text-center sm:pr-6">
            <p className="text-5xl font-extrabold text-ink">{product.ratingAvg.toFixed(1)}</p>
            <Stars value={product.ratingAvg} size={18} />
            <p className="mt-1 text-sm text-slate-500">{t('common.reviews', { count: product.ratingCount })}</p>
          </div>
          <div className="space-y-1.5">
            {distribution.map((d) => (
              <div key={d.star} className="flex items-center gap-3 text-sm">
                <span className="w-8 text-slate-500">{d.star}★</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white">
                  <div className="h-full rounded-full bg-amber-400" style={{ width: `${(d.count / total) * 100}%` }} />
                </div>
                <span className="w-8 text-right text-slate-500">{d.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {reviews.length ? (
        <ul className="divide-y divide-slate-100">
          {reviews.map((r) => (
            <li key={r.id} className="py-5">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary">{r.authorName.charAt(0).toUpperCase()}</span>
                <div>
                  <p className="text-sm font-semibold text-ink">{r.authorName}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Stars value={r.rating} size={12} /> {formatDate(r.createdAt, locale)}
                    {r.isVerifiedPurchase && (
                      <span className="flex items-center gap-1 text-accent-dark">
                        <BadgeCheck size={13} /> {t('product.verifiedPurchase')}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              {r.content && <p className="mt-3 text-[15px] leading-relaxed text-slate-700">{r.content}</p>}
              {r.images.length > 0 && (
                <div className="mt-3 flex gap-2">
                  {r.images.map((img) => (
                    <a key={img.thumb} href={img.full} target="_blank" rel="noreferrer" className="size-20 overflow-hidden rounded-xl">
                      <img src={img.thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </a>
                  ))}
                </div>
              )}
              {r.adminReply && (
                <div className="mt-3 rounded-xl border-l-4 border-primary bg-primary-50 p-3 text-sm">
                  <p className="font-semibold text-primary">{t('product.shopReply')}</p>
                  <p className="mt-1 text-slate-700">{r.adminReply}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">{t('product.noReviewsYet')}</p>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={t('product.writeReview')}>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            form.post(path(`/products/${product.id}/reviews`), { preserveScroll: true, forceFormData: true, onSuccess: () => { setOpen(false); form.reset() } })
          }}
          className="space-y-4"
        >
          <Field label={t('product.reviewRating')} error={form.errors.rating}>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <button key={i} type="button" onClick={() => form.setData('rating', i)} aria-label={`${i}`}>
                  <Star size={32} className={i <= form.data.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'} />
                </button>
              ))}
            </div>
          </Field>
          <Field label={t('product.reviewContent')} error={form.errors.content}>
            <textarea className="input" rows={4} maxLength={2000} value={form.data.content} onChange={(e) => form.setData('content', e.target.value)} />
          </Field>
          <Field label={t('product.reviewImages')} error={form.errors.images}>
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 p-3 text-sm text-slate-500 hover:border-primary">
              <ImagePlus size={18} /> {form.data.images.length ? `${form.data.images.length}/4` : 'JPG, PNG, WebP'}
              <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => form.setData('images', Array.from(e.target.files ?? []).slice(0, 4))} />
            </label>
          </Field>
          <button type="submit" disabled={form.processing} className="btn-primary w-full">
            {t('common.submit')}
          </button>
        </form>
      </Modal>
    </section>
  )
}

function Questions({ productId, questions }: { productId: number; questions: Props['questions'] }) {
  const { t, path, locale } = useI18n()
  const { user } = usePage().props
  const form = useForm({ authorName: user?.fullName ?? '', email: user?.email ?? '', question: '', turnstileToken: '' })

  return (
    <section id="questions" className="scroll-mt-32">
      <h2 className="mb-4 text-xl font-bold">{t('product.questions')}</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          form.post(path(`/products/${productId}/questions`), { preserveScroll: true, onSuccess: () => form.reset('question') })
        }}
        className="card space-y-3 p-4"
      >
        <textarea className="input" rows={2} required maxLength={1000} placeholder={t('product.questionPlaceholder')} value={form.data.question} onChange={(e) => form.setData('question', e.target.value)} aria-label={t('product.askQuestion')} />
        {form.errors.question && <p className="field-error">{form.errors.question}</p>}
        <div className="grid gap-3 sm:grid-cols-2">
          <input className="input" required maxLength={100} placeholder={t('product.reviewName')} value={form.data.authorName} onChange={(e) => form.setData('authorName', e.target.value)} aria-label={t('product.reviewName')} />
          <input className="input" type="email" placeholder={`Email (${t('common.optional')})`} value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} aria-label="email" />
        </div>
        <Turnstile onToken={(token) => form.setData('turnstileToken', token)} />
        <button type="submit" disabled={form.processing} className="btn-primary btn-sm">
          <MessageCircleQuestion size={15} /> {t('product.askQuestion')}
        </button>
      </form>

      {questions.length ? (
        <ul className="mt-5 space-y-4">
          {questions.map((q) => (
            <li key={q.id} className="rounded-2xl bg-mist p-4 text-sm">
              <p className="font-semibold text-ink">
                <span className="mr-1.5 text-primary">Q:</span>
                {q.question}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{q.authorName}</p>
              {q.answer && (
                <p className="mt-2.5 text-slate-700">
                  <span className="mr-1.5 font-semibold text-accent-dark">A:</span>
                  {q.answer}
                  {q.answeredAt && <span className="ml-2 text-xs text-slate-400">{formatDate(q.answeredAt, locale)}</span>}
                </p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-slate-500">{t('product.noQuestions')}</p>
      )}
    </section>
  )
}
