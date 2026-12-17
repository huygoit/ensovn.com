import { CircleCheck, Handshake } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import LeadForm from '~/components/lead_form'
import { Breadcrumbs } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

export default function Dealer({ provinces }: { provinces: { code: number; name: string }[] }) {
  const { t, path } = useI18n()
  return (
    <StoreLayout>
      <Seo title={t('pages.dealerTitle')} description={t('pages.dealerSub')} />
      <div className="container-page pb-10">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: t('pages.dealerTitle') }]} />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-gradient-to-br from-primary to-primary-light p-6 text-white sm:p-10">
            <Handshake size={40} className="text-highlight" />
            <h1 className="mt-4 text-3xl font-extrabold text-white">{t('pages.dealerTitle')}</h1>
            <p className="mt-3 text-white/85">{t('pages.dealerSub')}</p>
            <ul className="mt-6 space-y-3">
              {t('pages.dealerBenefits')
                .split('|')
                .map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <CircleCheck size={20} className="shrink-0 text-highlight" /> {b}
                  </li>
                ))}
            </ul>
          </div>
          <div className="card p-6 sm:p-8">
            <LeadForm type="dealer" provinces={provinces} />
          </div>
        </div>
      </div>
    </StoreLayout>
  )
}
