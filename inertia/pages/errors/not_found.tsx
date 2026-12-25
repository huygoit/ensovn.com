import { Link } from '@inertiajs/react'
import { SearchX } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { useI18n } from '~/hooks/use_i18n'

export default function NotFound() {
  const { t, path } = useI18n()

  return (
    <StoreLayout>
      <Seo title={t('errors.notFoundTitle')} noindex />
      <section className="mx-auto max-w-xl px-4 py-20 text-center">
        <span className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full bg-primary-50 text-primary">
          <SearchX size={38} />
        </span>
        <p className="text-sm font-bold text-primary">404</p>
        <h1 className="mt-2 text-3xl font-extrabold">{t('errors.notFoundTitle')}</h1>
        <p className="mt-4 text-slate-600">{t('errors.notFoundText')}</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href={path('/')} className="btn-outline">
            {t('common.home')}
          </Link>
          <Link href={path('/products')} className="btn-primary">
            {t('common.allProducts')}
          </Link>
        </div>
      </section>
    </StoreLayout>
  )
}
