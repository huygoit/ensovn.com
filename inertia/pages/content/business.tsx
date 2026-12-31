import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import LeadForm from '~/components/lead_form'
import { Breadcrumbs } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

export default function Business({ title, html }: { title: string; html: string }) {
  const { t, path } = useI18n()
  const heading = title || t('nav.business')
  return (
    <StoreLayout>
      <Seo title={heading} description={t('pages.businessSub')} alternates={{ vi: '/vi/business', en: '/en/business' }} />
      <div className="container-page pb-10">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: heading }]} />
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <article className="card p-6 sm:p-10">
            <h1 className="mb-6 text-2xl font-extrabold sm:text-3xl">{heading}</h1>
            <div className="prose-enso" dangerouslySetInnerHTML={{ __html: html }} />
          </article>
          <aside className="lg:sticky lg:top-36 lg:self-start">
            <div className="card p-6">
              <h2 className="mb-5 text-lg font-bold">{t('pages.businessCta')}</h2>
              <LeadForm type="business" />
            </div>
          </aside>
        </div>
      </div>
    </StoreLayout>
  )
}
