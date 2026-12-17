import { FileText, ShieldCheck } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { Breadcrumbs, EmptyState } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { formatDate } from '~/lib/format'

type Certificate = { id: number; title: string; description: string; issuer: string | null; issuedOn: string | null; image: string | null; file: string | null }

export default function Proof({ certificates }: { certificates: Certificate[] }) {
  const { t, path, locale } = useI18n()
  return (
    <StoreLayout>
      <Seo title={t('pages.proofTitle')} description={t('pages.proofSub')} />
      <div className="container-page pb-10">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: t('pages.proofTitle') }]} />
        <div className="mb-8 max-w-2xl">
          <h1 className="text-2xl font-extrabold sm:text-4xl">{t('pages.proofTitle')}</h1>
          <p className="mt-2 text-slate-500">{t('pages.proofSub')}</p>
        </div>
        {certificates.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c) => (
              <article key={c.id} className="card overflow-hidden">
                <div className="flex aspect-[4/3] items-center justify-center bg-mist">
                  {c.image ? <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-contain" /> : <ShieldCheck size={56} className="text-primary/40" />}
                </div>
                <div className="p-5">
                  <h2 className="font-bold">{c.title}</h2>
                  {c.issuer && <p className="mt-1 text-sm text-slate-500">{t('pages.issuedBy', { issuer: c.issuer })}</p>}
                  {c.issuedOn && <p className="text-xs text-slate-400">{formatDate(c.issuedOn, locale)}</p>}
                  {c.description && <p className="mt-3 text-sm text-slate-600">{c.description}</p>}
                  {c.file && (
                    <a href={c.file} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm mt-4">
                      <FileText size={15} /> {t('pages.viewDocument')}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="card">
            <EmptyState icon={<ShieldCheck size={34} />} title={t('pages.proofEmpty')} />
          </div>
        )}
      </div>
    </StoreLayout>
  )
}
