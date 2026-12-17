import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { Breadcrumbs } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { formatDate } from '~/lib/format'

type Props = { page: { title: string; html: string; metaDescription: string; updatedAt: string }; alternates: Record<string, string> }

export default function ContentPage({ page, alternates }: Props) {
  const { t, path, locale } = useI18n()
  return (
    <StoreLayout>
      <Seo title={page.title} description={page.metaDescription} alternates={alternates} />
      <div className="container-page max-w-3xl pb-10">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: page.title }]} />
        <article className="card p-6 sm:p-10">
          <h1 className="text-2xl font-extrabold sm:text-3xl">{page.title}</h1>
          <p className="mt-2 mb-6 text-xs text-slate-400">{formatDate(page.updatedAt, locale)}</p>
          <div className="prose-enso" dangerouslySetInnerHTML={{ __html: page.html }} />
        </article>
      </div>
    </StoreLayout>
  )
}
