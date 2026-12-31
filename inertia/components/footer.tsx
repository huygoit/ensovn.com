import { Link, usePage } from '@inertiajs/react'
import { BadgeCheck, Clock, Mail, MapPin, Phone } from 'lucide-react'
import Logo from '~/components/logo'
import { useI18n } from '~/hooks/use_i18n'

export default function Footer() {
  const { t, path } = useI18n()
  const { store, social, categories, footerPages } = usePage().props
  const policies = footerPages.filter((p) => p.type === 'policy')
  const about = footerPages.filter((p) => p.type !== 'policy' && p.slug !== 'giai-phap-doanh-nghiep' && p.slug !== 'business-solutions')
  const marketplaces = [
    { label: 'Shopee', href: social.shopee },
    { label: 'TikTok Shop', href: social.tiktokShop },
  ].filter((m) => m.href)

  const support = [
    { label: t('nav.guide'), href: path('/guide') },
    { label: t('nav.trackOrder'), href: path('/track-order') },
    { label: t('nav.faq'), href: path('/faq') },
    { label: t('nav.proof'), href: path('/proof') },
    { label: t('nav.whereToBuy'), href: path('/where-to-buy') },
    { label: t('nav.dealer'), href: path('/dealer') },
    { label: t('nav.business'), href: path('/business') },
    ...about.map((p) => ({ label: p.title, href: path(`/pages/${p.slug}`) })),
  ]

  return (
    <footer className="mt-16 border-t border-slate-200 bg-mist pb-20 lg:pb-0">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-12" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-600">{t('footer.tagline')}</p>
          <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
            <li className="flex gap-2.5">
              <MapPin size={17} className="mt-0.5 shrink-0 text-primary" /> {store.address}
            </li>
            <li>
              <a href={`tel:${store.phone}`} className="flex gap-2.5 hover:text-primary">
                <Phone size={17} className="shrink-0 text-primary" /> {store.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${store.email}`} className="flex gap-2.5 hover:text-primary">
                <Mail size={17} className="shrink-0 text-primary" /> {store.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock size={17} className="shrink-0 text-primary" /> {store.workingHours}
            </li>
          </ul>
        </div>

        <FooterColumn title={t('footer.shop')} links={categories.map((c) => ({ label: c.name, href: path(`/products/${c.slug}`) }))} />
        <FooterColumn title={t('footer.support')} links={support} />
        <div>
          <FooterColumn title={t('footer.policies')} links={policies.map((p) => ({ label: p.title, href: path(`/pages/${p.slug}`) }))} />
          {(social.facebook || social.tiktok || marketplaces.length > 0) && (
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-bold text-ink">{t('footer.follow')}</h3>
              <div className="flex flex-wrap gap-2">
                {social.facebook && (
                  <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="flex size-9 items-center justify-center rounded-full bg-white text-primary shadow-sm hover:bg-primary hover:text-white" aria-label="Facebook">
                    <span className="text-base font-extrabold">f</span>
                  </a>
                )}
                {social.tiktok && (
                  <a href={social.tiktok} target="_blank" rel="noopener noreferrer" className="flex h-9 items-center rounded-full bg-white px-3 text-xs font-bold text-ink shadow-sm hover:bg-ink hover:text-white">
                    TikTok
                  </a>
                )}
                {marketplaces.map((m) => (
                  <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" className="flex h-9 items-center rounded-full bg-white px-3 text-xs font-bold text-ink shadow-sm hover:bg-ink hover:text-white">
                    {m.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="container-page flex flex-col gap-4 py-6 text-xs leading-5 text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold text-slate-700">{store.companyName}</p>
            {store.taxCode && <p>{t('footer.taxCode', { code: store.taxCode })}</p>}
            {store.businessLicense && <p>{t('footer.license', { license: store.businessLicense })}</p>}
            <p>
              © {new Date().getFullYear()} Enso Dana. {t('footer.rights')}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {store.moitUrl && (
              <a href={store.moitUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg border border-sky-200 bg-white px-3 py-1.5 font-semibold text-sky-700">
                <BadgeCheck size={18} className="text-sky-600" />
                {t('footer.moit')}
              </a>
            )}
            {['COD', 'VNPay', 'VISA', 'Napas'].map((m) => (
              <span key={m} className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-600">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-bold text-ink">{title}</h3>
      <ul className="space-y-2 text-sm text-slate-600">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-primary">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
