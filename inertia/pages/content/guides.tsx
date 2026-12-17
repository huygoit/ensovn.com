import { Link } from '@inertiajs/react'
import { ArrowRight, BookOpen } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { Breadcrumbs, ProductImage } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import type { ProductCardData } from '~/types'

export default function Guides({ products }: { products: ProductCardData[] }) {
  const { t, path } = useI18n()
  return (
    <StoreLayout>
      <Seo title={t('pages.guideTitle')} description={t('pages.guideSub')} />
      <div className="container-page pb-10">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: t('pages.guideTitle') }]} />
        <div className="mb-8 flex items-start gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent-50 text-accent">
            <BookOpen size={28} />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold sm:text-4xl">{t('pages.guideTitle')}</h1>
            <p className="mt-2 text-slate-500">{t('pages.guideSub')}</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link key={p.id} href={path(`/guide/${p.slug}`)} className="card group flex items-center gap-4 p-4 transition hover:border-primary/40 hover:shadow-lg">
              <span className="size-20 shrink-0 overflow-hidden rounded-xl">
                <ProductImage src={p.image} alt={p.name} icon={p.icon} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold text-accent uppercase">{p.category}</span>
                <span className="mt-0.5 block font-bold text-ink group-hover:text-primary">{p.name}</span>
              </span>
              <ArrowRight size={18} className="shrink-0 text-slate-300 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </StoreLayout>
  )
}
