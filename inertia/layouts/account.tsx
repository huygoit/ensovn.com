import { type ReactNode } from 'react'
import { Link, router, usePage } from '@inertiajs/react'
import { Heart, LayoutDashboard, LogOut, MapPin, Package, Ticket, UserCog } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { useI18n } from '~/hooks/use_i18n'

/**
 * Khung trang tài khoản: menu bên trái trên desktop, thanh cuộn ngang trên mobile
 */
export default function AccountLayout({ title, children }: { title: string; children: ReactNode }) {
  const { t, path } = useI18n()
  const { url, props } = usePage()
  const current = url.split('?')[0]
  const items = [
    { href: path('/account'), label: t('account.overview'), icon: LayoutDashboard },
    { href: path('/account/orders'), label: t('account.orders'), icon: Package },
    { href: path('/account/addresses'), label: t('account.addresses'), icon: MapPin },
    { href: path('/account/wishlist'), label: t('account.wishlist'), icon: Heart },
    { href: path('/account/coupons'), label: t('account.coupons'), icon: Ticket },
    { href: path('/account/profile'), label: t('account.profile'), icon: UserCog },
  ]

  return (
    <StoreLayout>
      <Seo title={title} noindex />
      <div className="container-page py-6 sm:py-10">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-10">
          <aside className="min-w-0">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">{props.user?.initials}</span>
              <div className="min-w-0">
                <p className="truncate font-bold text-ink">{props.user?.fullName}</p>
                <p className="truncate text-sm text-slate-500">{props.user?.email}</p>
              </div>
            </div>
            <nav className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:px-0">
              {items.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  // Cuộn tab đang chọn vào giữa thanh menu ngang trên mobile
                  ref={current === href ? (el: HTMLAnchorElement | null) => el?.scrollIntoView({ inline: 'center', block: 'nearest' }) : undefined}
                  className={`flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap lg:rounded-xl lg:py-2.5 ${current === href ? 'bg-primary text-white' : 'bg-mist text-ink hover:bg-primary-50 lg:bg-transparent'}`}
                >
                  <Icon size={17} /> {label}
                </Link>
              ))}
              <button type="button" onClick={() => router.post(path('/logout'))} className="flex shrink-0 items-center gap-2.5 rounded-full bg-mist px-4 py-2 text-sm font-medium whitespace-nowrap text-sale lg:rounded-xl lg:bg-transparent lg:py-2.5 lg:hover:bg-rose-50">
                <LogOut size={17} /> {t('common.logout')}
              </button>
            </nav>
          </aside>
          <section className="min-w-0">
            <h1 className="mb-5 text-2xl font-extrabold">{title}</h1>
            {children}
          </section>
        </div>
      </div>
    </StoreLayout>
  )
}
