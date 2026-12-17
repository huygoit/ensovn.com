import { Head } from '@inertiajs/react'
import StoreLayout from '~/layouts/store'
import { useI18n } from '~/hooks/use_i18n'

export default function Home() {
  const { t } = useI18n()

  return (
    <>
      <Head title={t('home.title')} />
      <section className="mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center">
        <span className="mb-6 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
          {t('home.badge')}
        </span>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-brand-ink sm:text-5xl">
          {t('home.title')}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-600">{t('home.lead')}</p>
        <span className="mt-10 inline-flex h-12 items-center rounded-full bg-primary px-8 font-semibold text-white">
          {t('home.cta')}
        </span>
      </section>
    </>
  )
}

Home.layout = [StoreLayout]
