import { Head } from '@inertiajs/react'
import StoreLayout from '~/layouts/store'
import { useI18n } from '~/hooks/use_i18n'

export default function ServerError() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <Head title="500" />
      <p className="text-sm font-semibold text-primary">500</p>
      <h1 className="mt-2 text-3xl font-bold">{t('errors.serverErrorTitle')}</h1>
      <p className="mt-4 text-slate-600">{t('errors.serverErrorText')}</p>
    </section>
  )
}

ServerError.layout = [StoreLayout]
