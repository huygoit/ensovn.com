import { Link } from '@inertiajs/react'
import { ServerCrash } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { useI18n } from '~/hooks/use_i18n'

export default function ServerError() {
  const { t, path } = useI18n()

  return (
    <StoreLayout>
      <Seo title={t('errors.serverErrorTitle')} noindex />
      <section className="mx-auto max-w-xl px-4 py-20 text-center">
        <span className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full bg-rose-50 text-sale">
          <ServerCrash size={38} />
        </span>
        <h1 className="text-3xl font-extrabold">{t('errors.serverErrorTitle')}</h1>
        <p className="mt-4 text-slate-600">{t('errors.serverErrorText')}</p>
        <Link href={path('/')} className="btn-primary mt-8">
          {t('common.home')}
        </Link>
      </section>
    </StoreLayout>
  )
}
