import { usePage } from '@inertiajs/react'
import { ExternalLink, MapPin, Navigation, Phone, Store } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { Breadcrumbs } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

type Retailer = { id: number; type: string; name: string; address: string | null; phone: string | null; url: string | null; mapUrl: string | null; province: string | null }

export default function WhereToBuy({ retailers }: { retailers: Retailer[] }) {
  const { t, path } = useI18n()
  const { social } = usePage().props
  const online = [
    { name: 'Shopee', url: social.shopee },
    { name: 'TikTok Shop', url: social.tiktokShop },
    ...retailers.filter((r) => r.type === 'online').map((r) => ({ name: r.name, url: r.url })),
  ].filter((o) => o.url)
  const groups = [
    { type: 'store', title: t('pages.stores') },
    { type: 'garage', title: t('pages.garages') },
  ]

  return (
    <StoreLayout>
      <Seo title={t('pages.whereTitle')} description={t('pages.whereSub')} />
      <div className="container-page pb-10">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: t('pages.whereTitle') }]} />
        <h1 className="text-2xl font-extrabold sm:text-4xl">{t('pages.whereTitle')}</h1>
        <p className="mt-2 mb-8 text-slate-500">{t('pages.whereSub')}</p>

        {online.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold">{t('pages.online')}</h2>
            <div className="flex flex-wrap gap-3">
              {online.map((o) => (
                <a key={o.name} href={o.url!} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  {o.name} <ExternalLink size={15} />
                </a>
              ))}
            </div>
          </section>
        )}

        {groups.map((g) => {
          const items = retailers.filter((r) => r.type === g.type)
          if (!items.length) return null
          return (
            <section key={g.type} className="mb-10">
              <h2 className="mb-4 text-lg font-bold">{g.title}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((r) => (
                  <div key={r.id} className="card p-5">
                    <h3 className="flex items-center gap-2 font-bold">
                      <Store size={18} className="text-primary" /> {r.name}
                    </h3>
                    {r.address && (
                      <p className="mt-2 flex gap-2 text-sm text-slate-600">
                        <MapPin size={16} className="mt-0.5 shrink-0 text-slate-400" /> {r.address}
                        {r.province && `, ${r.province}`}
                      </p>
                    )}
                    {r.phone && (
                      <a href={`tel:${r.phone}`} className="mt-1.5 flex gap-2 text-sm text-slate-600 hover:text-primary">
                        <Phone size={16} className="shrink-0 text-slate-400" /> {r.phone}
                      </a>
                    )}
                    {r.mapUrl && (
                      <a href={r.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm mt-4">
                        <Navigation size={14} /> {t('pages.directions')}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </StoreLayout>
  )
}
