import { useState } from 'react'
import { Link, router, usePage } from '@inertiajs/react'
import { PackageSearch, SlidersHorizontal, Zap } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { ProductGrid } from '~/components/product_card'
import { Breadcrumbs, CategoryIcon, Drawer, EmptyState, Pagination } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { catalogPath } from '~/lib/format'
import type { ProductCardData } from '~/types'

type Filters = { category: string | null; q: string; sort: string; price: string | null; flash: boolean }
type Props = {
  products: ProductCardData[]
  meta: { total: number; currentPage: number; lastPage: number }
  filters: Filters
  category: { name: string; description: string; icon: string; slugs: { vi: string; en: string } } | null
  alternates: Record<string, string>
}

export default function ProductIndex({ products, meta, filters, category, alternates }: Props) {
  const { t, path, locale } = useI18n()
  const { categories, appUrl } = usePage().props
  const baseUrl = appUrl.replace(/\/$/, '')
  const [filterOpen, setFilterOpen] = useState(false)

  const sorts = [
    { value: 'featured', label: t('catalog.sortFeatured') },
    { value: 'best_selling', label: t('catalog.sortBestSelling') },
    { value: 'newest', label: t('catalog.sortNewest') },
    { value: 'price_asc', label: t('catalog.sortPriceAsc') },
    { value: 'price_desc', label: t('catalog.sortPriceDesc') },
  ]
  const prices = [
    { value: 'under-150', label: '< 150.000₫' },
    { value: '150-300', label: '150.000₫ - 300.000₫' },
    { value: 'over-300', label: '> 300.000₫' },
  ]

  function query(next: Partial<Filters> & { page?: number }) {
    const merged = { ...filters, page: undefined, ...next }
    const params: Record<string, string | number> = {}
    if (merged.q) params.q = merged.q
    if (merged.sort && merged.sort !== 'featured') params.sort = merged.sort
    if (merged.price) params.price = merged.price
    if (merged.flash) params.flash = 1
    if (merged.page && merged.page > 1) params.page = merged.page
    return params
  }

  function catalogHref(next: Partial<Filters> & { page?: number } = {}) {
    const merged = { ...filters, ...next }
    const params = new URLSearchParams(query(next) as Record<string, string>).toString()
    const base = path(catalogPath(merged.category))
    return params ? `${base}?${params}` : base
  }

  function apply(next: Partial<Filters>) {
    router.get(catalogHref(next), {}, { preserveScroll: true, preserveState: true })
  }

  const hrefFor = (page: number) => catalogHref({ page })
  const heading = filters.q ? t('catalog.searchResults', { q: filters.q }) : category ? category.name : filters.flash ? t('nav.flashSale') : t('common.allProducts')
  const title = category && !filters.q ? t('catalog.categoryTitle', { name: category.name }) : !filters.q && !filters.flash ? t('catalog.seoTitle') : heading
  const hasFilters = Boolean(filters.category || filters.price || filters.flash || filters.q)
  const filtered = Boolean(filters.q || filters.price || filters.flash || (filters.sort && filters.sort !== 'featured') || meta.currentPage > 1)

  const filterPanel = (
    <div className="space-y-7">
      <div>
        <h3 className="mb-3 text-sm font-bold">{t('catalog.category')}</h3>
        <div className="space-y-1">
          <FilterOption active={!filters.category} href={catalogHref({ category: null })}>
            {t('catalog.all')}
          </FilterOption>
          {categories.map((c) => (
            <FilterOption key={c.id} active={filters.category === c.slug} href={catalogHref({ category: c.slug })}>
              <CategoryIcon name={c.icon} size={17} className="text-primary" /> {c.name}
            </FilterOption>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-3 text-sm font-bold">{t('catalog.price')}</h3>
        <div className="space-y-1">
          {prices.map((p) => (
            <FilterOption key={p.value} active={filters.price === p.value} href={catalogHref({ price: filters.price === p.value ? null : p.value })}>
              {p.label}
            </FilterOption>
          ))}
        </div>
      </div>
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
        <input type="checkbox" checked={filters.flash} onChange={(e) => apply({ flash: e.target.checked })} className="size-4 accent-sale" />
        <Zap size={16} className="fill-sale text-sale" /> {t('nav.flashSale')}
      </label>
      {hasFilters && (
        <Link href={path('/products')} className="text-sm font-semibold text-sale hover:underline">
          {t('catalog.clearFilters')}
        </Link>
      )}
    </div>
  )

  return (
    <StoreLayout>
      <Seo
        title={title}
        description={category?.description || t('catalog.metaDescription')}
        alternates={alternates}
        noindex={filtered}
        jsonLd={
          filtered
            ? undefined
            : [
                {
                  '@context': 'https://schema.org',
                  '@type': 'CollectionPage',
                  'name': category?.name ?? t('catalog.seoTitle'),
                  'description': category?.description || t('catalog.metaDescription'),
                  'url': `${baseUrl}${alternates[locale]}`,
                },
                {
                  '@context': 'https://schema.org',
                  '@type': 'BreadcrumbList',
                  'itemListElement': [
                    { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${baseUrl}${path('/')}` },
                    { '@type': 'ListItem', 'position': 2, 'name': t('common.products'), 'item': `${baseUrl}${path('/products')}` },
                    ...(category ? [{ '@type': 'ListItem', 'position': 3, 'name': category.name, 'item': `${baseUrl}${alternates[locale]}` }] : []),
                  ],
                },
                {
                  '@context': 'https://schema.org',
                  '@type': 'ItemList',
                  'itemListElement': products.map((p, i) => ({
                    '@type': 'ListItem',
                    'position': i + 1,
                    'url': `${baseUrl}${path(`/products/${p.slug}`)}`,
                    'name': p.name,
                  })),
                },
              ]
        }
      />
      <div className="container-page">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: t('common.products'), href: category || hasFilters ? path('/products') : undefined }, ...(category ? [{ label: category.name }] : [])]} />

        <div className="mb-6 flex items-center gap-4 rounded-3xl bg-gradient-to-r from-primary-50 via-white to-accent-50 p-5 sm:p-7">
          {category && (
            <span className="hidden size-16 shrink-0 items-center justify-center rounded-2xl bg-white text-primary shadow-sm sm:flex">
              <CategoryIcon name={category.icon} size={32} />
            </span>
          )}
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{heading}</h1>
            <p className="mt-1 text-sm text-slate-500">{category?.description || t('catalog.count', { count: meta.total })}</p>
          </div>
        </div>

        <div className="scrollbar-none -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 lg:hidden">
          <Chip active={!filters.category} href={catalogHref({ category: null })}>
            {t('catalog.all')}
          </Chip>
          {categories.map((c) => (
            <Chip key={c.id} active={filters.category === c.slug} href={catalogHref({ category: c.slug })}>
              {c.name}
            </Chip>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-36">{filterPanel}</div>
          </aside>

          <div>
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="hidden text-sm text-slate-500 sm:block">{t('catalog.count', { count: meta.total })}</p>
              <button type="button" onClick={() => setFilterOpen(true)} className="btn-outline btn-sm lg:hidden">
                <SlidersHorizontal size={15} /> {t('catalog.filter')}
              </button>
              <label className="flex items-center gap-2 text-sm">
                <span className="hidden text-slate-500 sm:inline">{t('catalog.sort')}:</span>
                <select value={filters.sort} onChange={(e) => apply({ sort: e.target.value })} className="input h-9 w-auto rounded-full py-0 pr-8 text-sm" aria-label={t('catalog.sort')}>
                  {sorts.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {products.length ? (
              <>
                <ProductGrid products={products} eagerCount={4} columns="md:grid-cols-3" />
                <Pagination meta={meta} hrefFor={hrefFor} />
              </>
            ) : (
              <EmptyState
                icon={<PackageSearch size={34} />}
                title={t('catalog.empty')}
                text={t('catalog.emptyHint')}
                action={
                  <Link href={path('/products')} className="btn-primary">
                    {t('catalog.clearFilters')}
                  </Link>
                }
              />
            )}
          </div>
        </div>
      </div>

      <Drawer open={filterOpen} onClose={() => setFilterOpen(false)} side="left" title={t('catalog.filter')}>
        <div className="p-5" onClick={(e) => (e.target as HTMLElement).closest('button,input') && setTimeout(() => setFilterOpen(false), 150)}>
          {filterPanel}
        </div>
      </Drawer>
    </StoreLayout>
  )
}

function FilterOption(props: { active: boolean; href: string; children: React.ReactNode }) {
  return (
    <Link
      href={props.href}
      preserveScroll
      preserveState
      className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition ${props.active ? 'bg-primary-50 font-semibold text-primary' : 'text-slate-600 hover:bg-mist'}`}
    >
      {props.children}
    </Link>
  )
}

function Chip(props: { active: boolean; href: string; children: React.ReactNode }) {
  return (
    <Link
      href={props.href}
      preserveScroll
      preserveState
      className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium whitespace-nowrap transition ${props.active ? 'border-primary bg-primary text-white' : 'border-slate-200 bg-white text-ink'}`}
    >
      {props.children}
    </Link>
  )
}
