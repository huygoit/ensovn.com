import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { FaqList } from '~/pages/home'
import { Breadcrumbs } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

type Faq = { id: number; group: string; question: string; answer: string }

export default function FaqPage({ faqs }: { faqs: Faq[] }) {
  const { t, path } = useI18n()
  const groups = [...new Set(faqs.map((f) => f.group))]
  return (
    <StoreLayout>
      <Seo
        title={t('pages.faqTitle')}
        description={t('pages.faqSub')}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          'mainEntity': faqs.map((f) => ({ '@type': 'Question', 'name': f.question, 'acceptedAnswer': { '@type': 'Answer', 'text': f.answer } })),
        }}
      />
      <div className="container-page max-w-3xl pb-10">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: t('pages.faqTitle') }]} />
        <h1 className="mb-8 text-2xl font-extrabold sm:text-4xl">{t('pages.faqTitle')}</h1>
        <div className="space-y-8">
          {groups.map((group) => (
            <section key={group}>
              <h2 className="mb-3 text-lg font-bold">{t(`pages.faqGroups.${group}`)}</h2>
              <FaqList faqs={faqs.filter((f) => f.group === group)} />
            </section>
          ))}
        </div>
      </div>
    </StoreLayout>
  )
}
