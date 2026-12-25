import { useState } from 'react'
import { Link, useForm, usePage } from '@inertiajs/react'
import { BadgeCheck, ChevronDown, Copy, Droplets, Leaf, Mail, RefreshCw, ShieldCheck, Sparkles, Ticket, Truck, Undo2, Wind, Zap } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import HeroSlider, { type BannerData } from '~/components/hero_slider'
import ProductCard, { ProductGrid } from '~/components/product_card'
import Countdown from '~/components/countdown'
import { CategoryIcon, SectionHeading, Stars } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { formatDate, formatPrice } from '~/lib/format'
import type { ProductCardData } from '~/types'

type Review = { id: number; authorName: string; rating: number; content: string | null; isVerifiedPurchase: boolean; productName: string; productSlug: string; createdAt: string }
type Faq = { id: number; question: string; answer: string }
type Post = { id: number; slug: string; title: string; excerpt: string; cover: string | null; publishedAt: string }
export type CouponData = { code: string; type: string; value: number; description: string; minOrderAmount: number; endsAt: string | null }

type Props = {
  banners: BannerData[]
  flashSale: { name: string; endsAt: string; products: ProductCardData[] } | null
  featured: ProductCardData[]
  bestSelling: ProductCardData[]
  newest: ProductCardData[]
  bundles: ProductCardData[]
  reviews: Review[]
  faqs: Faq[]
  posts: Post[]
  coupons: CouponData[]
}

export default function Home(props: Props) {
  const { t, path } = useI18n()
  const { categories, store, appUrl, locale } = usePage().props
  const origin = appUrl.replace(/\/$/, '')

  return (
    <StoreLayout>
      <Seo
        title={t('home.seoTitle')}
        description={t('home.metaDescription')}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            'name': store.companyName,
            'url': `${origin}/${locale}`,
            'logo': `${origin}/images/logo-enso.png`,
            'telephone': store.phone,
            'email': store.email,
            'address': { '@type': 'PostalAddress', 'streetAddress': store.address, 'addressCountry': 'VN' },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            'name': 'Enso',
            'url': `${origin}/${locale}`,
            'potentialAction': {
              '@type': 'SearchAction',
              'target': `${origin}/${locale}/products?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          },
        ]}
      />

      <div className="container-page pt-4 sm:pt-6">
        <HeroSlider banners={props.banners} />
      </div>

      <TrustStrip />

      <section className="container-page mt-10 sm:mt-14">
        <SectionHeading title={t('home.shopBySpace')} subtitle={t('home.shopBySpaceSub')} />
        <div className="grid grid-cols-3 gap-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-7">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={path(`/products/${c.slug}`)}
              className="group flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-2 py-4 text-center transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 sm:py-6"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-50 to-accent-50 text-primary transition group-hover:from-primary group-hover:to-primary-light group-hover:text-white sm:size-16">
                <CategoryIcon name={c.icon} size={28} />
              </span>
              <span className="text-[13px] leading-tight font-semibold text-ink sm:text-sm">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {props.flashSale && <FlashSaleBlock sale={props.flashSale} />}

      {props.coupons.length > 0 && <CouponStrip coupons={props.coupons} />}

      <ProductTabs featured={props.featured} bestSelling={props.bestSelling} newest={props.newest} />

      <WhyEnso />

      {props.bundles.length > 0 && (
        <section className="container-page mt-14">
          <SectionHeading title={t('home.bundles')} subtitle={t('home.bundlesSub')} href={path(`/products/${categories.find((c) => c.slug === 'combo-tiet-kiem' || c.slug === 'value-bundles')?.slug ?? 'combo-tiet-kiem'}`)} />
          <ProductGrid products={props.bundles} />
        </section>
      )}

      {props.reviews.length > 0 && (
        <section className="container-page mt-14">
          <SectionHeading title={t('home.reviewsTitle')} />
          <div className="scrollbar-none -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-3">
            {props.reviews.map((r) => (
              <figure key={r.id} className="card w-[85%] shrink-0 snap-start p-5 sm:w-auto">
                <Stars value={r.rating} />
                <blockquote className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-slate-700">“{r.content}”</blockquote>
                <figcaption className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-sm">
                  <span className="font-semibold text-ink">{r.authorName}</span>
                  <Link href={path(`/products/${r.productSlug}`)} className="truncate text-xs text-primary hover:underline">
                    {r.productName}
                  </Link>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {props.posts.length > 0 && (
        <section className="container-page mt-14">
          <SectionHeading title={t('home.blogTitle')} href={path('/blog')} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {props.posts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}

      {props.faqs.length > 0 && (
        <section className="container-page mt-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight sm:text-[28px]">{t('home.faqTitle')}</h2>
              <Link href={path('/faq')} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                {t('common.viewAll')} →
              </Link>
            </div>
            <FaqList faqs={props.faqs} />
          </div>
        </section>
      )}

      <Newsletter />
    </StoreLayout>
  )
}

export function TrustStrip() {
  const { t } = useI18n()
  const { freeShippingThreshold } = usePage().props
  const items = [
    { icon: Truck, title: t('trust.freeShip'), text: t('trust.freeShipText', { amount: formatPrice(freeShippingThreshold) }) },
    { icon: Undo2, title: t('trust.returns'), text: t('trust.returnsText') },
    { icon: BadgeCheck, title: t('trust.genuine'), text: t('trust.genuineText') },
    { icon: ShieldCheck, title: t('trust.securePay'), text: t('trust.securePayText') },
  ]
  return (
    <section className="container-page mt-4 sm:mt-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3 bg-white p-3.5 sm:p-5">
            <Icon size={26} strokeWidth={1.6} className="shrink-0 text-primary" />
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-ink sm:text-sm">{title}</p>
              <p className="truncate text-xs text-slate-500">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function FlashSaleBlock({ sale }: { sale: NonNullable<Props['flashSale']> }) {
  const { t, path } = useI18n()
  const [ended, setEnded] = useState(false)
  if (ended) return null
  return (
    <section className="container-page mt-12">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-sale via-rose-500 to-orange-400 p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
          <div className="flex flex-wrap items-center gap-3 text-white sm:gap-5">
            <h2 className="flex items-center gap-2 text-2xl font-extrabold text-white italic sm:text-3xl">
              <Zap size={28} className="fill-highlight text-highlight" /> {t('home.flashSale').toUpperCase()}
            </h2>
            <div className="flex items-center gap-2 text-sm font-medium">
              <span className="hidden sm:inline">{t('home.endsIn')}</span>
              <Countdown endsAt={sale.endsAt} onEnd={() => setEnded(true)} />
            </div>
          </div>
          <Link href={path('/products?flash=1')} className="text-sm font-semibold text-white hover:underline">
            {t('common.viewAll')} →
          </Link>
        </div>
        <div className="scrollbar-none -mx-4 flex snap-x gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0 lg:grid-cols-4">
          {sale.products.map((p) => (
            <div key={`${p.id}-${p.variantId}`} className="w-[46%] shrink-0 snap-start sm:w-auto">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CouponStrip({ coupons }: { coupons: CouponData[] }) {
  const { t, locale } = useI18n()
  const [copied, setCopied] = useState<string | null>(null)

  function copy(code: string) {
    navigator.clipboard?.writeText(code)
    setCopied(code)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section className="container-page mt-12">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold sm:text-xl">
        <Ticket size={22} className="text-primary" /> {t('home.coupons')}
      </h2>
      <div className="scrollbar-none -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
        {coupons.map((c) => (
          <div key={c.code} className="relative flex w-72 shrink-0 overflow-hidden rounded-2xl border border-primary/20 bg-white sm:w-auto">
            <div className="flex w-20 shrink-0 flex-col items-center justify-center bg-gradient-to-b from-primary to-primary-light p-2 text-center text-white">
              <span className="text-lg leading-none font-extrabold">
                {c.type === 'percent' ? `${c.value}%` : c.type === 'free_shipping' ? <Truck size={26} /> : `${c.value / 1000}K`}
              </span>
            </div>
            <div className="flex min-w-0 flex-1 flex-col border-l-2 border-dashed border-primary/20 p-3">
              <p className="line-clamp-2 text-[13px] leading-snug font-medium text-ink">{c.description}</p>
              <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                <div className="min-w-0 text-[11px] text-slate-500">
                  <p className="font-mono font-bold text-primary">{c.code}</p>
                  {c.endsAt && <p>{t('coupon.expires', { date: formatDate(c.endsAt, locale) })}</p>}
                </div>
                <button type="button" onClick={() => copy(c.code)} className="btn btn-sm h-8 bg-primary-50 px-3 text-primary hover:bg-primary hover:text-white">
                  {copied === c.code ? t('common.copied') : <><Copy size={13} /> {t('common.copy')}</>}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function ProductTabs(props: { featured: ProductCardData[]; bestSelling: ProductCardData[]; newest: ProductCardData[] }) {
  const { t, path } = useI18n()
  const tabs = [
    { key: 'featured', label: t('catalog.sortFeatured'), items: props.featured.length ? props.featured : props.bestSelling },
    { key: 'best', label: t('catalog.sortBestSelling'), items: props.bestSelling },
    { key: 'new', label: t('catalog.sortNewest'), items: props.newest },
  ]
  const [active, setActive] = useState('featured')
  const current = tabs.find((tab) => tab.key === active)!

  return (
    <section className="container-page mt-14">
      <SectionHeading
        title={t('home.bestSellers')}
        action={
          <div className="scrollbar-none flex gap-1 overflow-x-auto rounded-full bg-mist p-1" role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active === tab.key}
                onClick={() => setActive(tab.key)}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition sm:px-4 sm:text-sm ${active === tab.key ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-ink'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        }
      />
      <ProductGrid products={current.items} eagerCount={4} />
      <div className="mt-8 text-center">
        <Link href={path('/products')} className="btn-outline">
          {t('common.allProducts')}
        </Link>
      </div>
    </section>
  )
}

function WhyEnso() {
  const { t } = useI18n()
  const features = [
    { icon: Leaf, title: t('home.why1Title'), text: t('home.why1Text') },
    { icon: Wind, title: t('home.why2Title'), text: t('home.why2Text') },
    { icon: RefreshCw, title: t('home.why3Title'), text: t('home.why3Text') },
    { icon: ShieldCheck, title: t('home.why4Title'), text: t('home.why4Text') },
  ]
  const steps = [t('home.how1'), t('home.how2'), t('home.how3')]

  return (
    <section className="mt-16 bg-gradient-to-b from-mist to-white py-14 sm:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="badge bg-accent-50 text-accent-dark">
            <Sparkles size={13} /> Enso
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">{t('home.whyTitle')}</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">{t('home.whySub')}</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-4 text-center sm:p-6">
              <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary text-white sm:size-14">
                <Icon size={24} strokeWidth={1.8} />
              </span>
              <h3 className="mt-4 text-[15px] font-bold sm:text-base">{title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500 sm:text-sm">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-3xl bg-ink p-6 text-white sm:p-10">
          <h3 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
            <Droplets size={24} className="text-accent" /> {t('home.howTitle')}
          </h3>
          <ol className="mt-6 grid gap-5 sm:grid-cols-3">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-highlight text-lg font-extrabold text-ink">{i + 1}</span>
                <p className="pt-1.5 text-[15px] leading-relaxed text-white/85">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function PostCard({ post }: { post: Post }) {
  const { t, path, locale } = useI18n()
  return (
    <article className="group card overflow-hidden transition hover:shadow-lg">
      <Link href={path(`/blog/${post.slug}`)} className="block aspect-[16/9] overflow-hidden bg-gradient-to-br from-primary-50 to-accent-50">
        {post.cover ? (
          <img src={post.cover} alt={post.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center text-primary/40">
            <Leaf size={56} strokeWidth={1.2} />
          </div>
        )}
      </Link>
      <div className="p-5">
        <time className="text-xs text-slate-400">{formatDate(post.publishedAt, locale)}</time>
        <h3 className="mt-1.5 line-clamp-2 text-base leading-snug font-bold">
          <Link href={path(`/blog/${post.slug}`)} className="hover:text-primary">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && <p className="mt-2 line-clamp-2 text-sm text-slate-500">{post.excerpt}</p>}
        <Link href={path(`/blog/${post.slug}`)} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
          {t('pages.readMore')} →
        </Link>
      </div>
    </article>
  )
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {faqs.map((f) => (
        <details key={f.id} className="group px-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-semibold text-ink">
            {f.question}
            <ChevronDown size={18} className="shrink-0 text-slate-400 transition group-open:rotate-180" />
          </summary>
          <p className="pb-5 text-[15px] leading-relaxed whitespace-pre-line text-slate-600">{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

function Newsletter() {
  const { t, path } = useI18n()
  const form = useForm({ email: '', consent: false })
  const [done, setDone] = useState(false)

  return (
    <section className="container-page mt-16">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-light px-6 py-10 sm:px-12 sm:py-14">
        <div className="absolute -top-10 -right-10 size-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 left-1/3 size-40 rounded-full bg-accent/30" />
        <div className="relative grid items-center gap-6 lg:grid-cols-2">
          <div className="text-white">
            <Mail size={32} className="mb-3 text-highlight" />
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{t('home.newsletterTitle')}</h2>
            <p className="mt-2 text-white/85">{t('home.newsletterSub')}</p>
          </div>
          {done ? (
            <p className="rounded-2xl bg-white/15 p-5 text-lg font-semibold text-white">{t('home.newsletterDone')}</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                form.post(path('/newsletter'), { preserveScroll: true, onSuccess: () => setDone(true) })
              }}
            >
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  required
                  value={form.data.email}
                  onChange={(e) => form.setData('email', e.target.value)}
                  placeholder={t('home.newsletterPlaceholder')}
                  aria-label={t('home.newsletterPlaceholder')}
                  className="input h-12 flex-1 rounded-full border-0"
                />
                <button type="submit" disabled={form.processing} className="btn h-12 bg-highlight text-ink hover:bg-white">
                  {t('home.newsletterButton')}
                </button>
              </div>
              {form.errors.email && <p className="mt-2 text-sm text-highlight">{form.errors.email}</p>}
              <label className="mt-3 flex items-start gap-2 text-[13px] text-white/85">
                <input type="checkbox" required checked={form.data.consent} onChange={(e) => form.setData('consent', e.target.checked)} className="mt-0.5 size-4 accent-highlight" />
                {t('home.newsletterConsent')}
              </label>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
