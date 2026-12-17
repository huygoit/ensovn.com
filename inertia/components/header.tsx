import { useEffect, useState } from 'react'
import { Link, router, usePage } from '@inertiajs/react'
import { ChevronRight, Heart, Menu, Phone, ShoppingBag, User, Zap } from 'lucide-react'
import Logo from '~/components/logo'
import SearchBox from '~/components/search_box'
import LocaleSwitcher from '~/components/locale_switcher'
import { CategoryIcon, Drawer } from '~/components/ui'
import { openCartDrawer } from '~/components/cart_drawer'
import { useI18n } from '~/hooks/use_i18n'
import { formatPrice } from '~/lib/format'

export function useContentLinks() {
  const { t, path } = useI18n()
  return [
    { label: t('nav.guide'), href: path('/guide') },
    { label: t('nav.proof'), href: path('/proof') },
    { label: t('nav.blog'), href: path('/blog') },
    { label: t('nav.whereToBuy'), href: path('/where-to-buy') },
    { label: t('nav.business'), href: path('/business') },
  ]
}

export function CartButton({ className = '' }: { className?: string }) {
  const { t } = useI18n()
  const { cartCount } = usePage().props
  return (
    <button type="button" onClick={openCartDrawer} className={`relative rounded-full p-2.5 text-ink hover:bg-slate-100 ${className}`} aria-label={t('common.cart')}>
      <ShoppingBag size={22} strokeWidth={1.8} />
      {cartCount > 0 && (
        <span className="absolute top-0.5 right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-sale px-1 text-[10px] font-bold text-white">
          {cartCount > 99 ? '99+' : cartCount}
        </span>
      )}
    </button>
  )
}

export default function Header() {
  const { t, path } = useI18n()
  const { props, url } = usePage()
  const { categories, user, freeShippingThreshold, store } = props
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => router.on('navigate', () => setMenuOpen(false)), [])
  const contentLinks = useContentLinks()
  const accountHref = user ? (user.isStaff ? '/admin' : path('/account')) : path('/login')
  const initialQuery = url.includes('?') ? new URLSearchParams(url.split('?')[1]).get('q') ?? '' : ''

  return (
    <>
      <div className="bg-ink text-white">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-[12px] sm:text-[13px]">
          <p className="truncate">
            <span className="text-highlight">★</span> {t('announcement', { amount: formatPrice(freeShippingThreshold) })}
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <Link href={path('/track-order')} className="hover:text-highlight">
              {t('nav.trackOrder')}
            </Link>
            <a href={`tel:${store.phone}`} className="flex items-center gap-1.5 hover:text-highlight">
              <Phone size={13} /> {store.phone}
            </a>
            <LocaleSwitcher className="hover:text-highlight" />
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="container-page flex h-16 items-center gap-3 lg:h-20 lg:gap-8">
          <button type="button" onClick={() => setMenuOpen(true)} className="-ml-2 rounded-full p-2 text-ink hover:bg-slate-100 lg:hidden" aria-label={t('common.menu')}>
            <Menu size={24} />
          </button>
          <Logo className="h-9 lg:h-12" />
          <div className="hidden max-w-xl flex-1 md:block">
            <SearchBox initial={initialQuery} />
          </div>
          <div className="ml-auto flex items-center gap-0.5">
            <Link href={accountHref} className="hidden items-center gap-2 rounded-full p-2.5 text-ink hover:bg-slate-100 sm:flex" aria-label={t('common.account')}>
              {user ? (
                <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{user.initials}</span>
              ) : (
                <User size={22} strokeWidth={1.8} />
              )}
              <span className="hidden text-sm font-medium xl:inline">{user ? user.fullName?.split(' ').pop() : t('common.login')}</span>
            </Link>
            <Link href={path('/account/wishlist')} className="hidden rounded-full p-2.5 text-ink hover:bg-slate-100 sm:block" aria-label={t('common.wishlist')}>
              <Heart size={22} strokeWidth={1.8} />
            </Link>
            <CartButton />
          </div>
        </div>

        <div className="container-page pb-3 md:hidden">
          <SearchBox initial={initialQuery} />
        </div>

        <nav className="hidden border-t border-slate-100 lg:block" aria-label="main">
          <div className="container-page scrollbar-none flex h-12 items-center gap-0.5 overflow-x-auto text-sm font-medium whitespace-nowrap xl:gap-1">
            <Link href={path('/products')} className="rounded-full px-3 py-1.5 text-ink hover:bg-primary-50 hover:text-primary">
              {t('common.allProducts')}
            </Link>
            {categories.map((c) => (
              <Link
                key={c.id}
                href={path(`/products?category=${c.slug}`)}
                className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-ink hover:bg-primary-50 hover:text-primary"
              >
                <CategoryIcon name={c.icon} size={16} className="hidden text-primary 2xl:block" />
                {c.name}
              </Link>
            ))}
            <span className="mx-2 h-5 w-px bg-slate-200" />
            <Link href={path('/guide')} className="rounded-full px-3 py-1.5 text-ink hover:text-primary">
              {t('nav.guide')}
            </Link>
            <Link href={path('/blog')} className="rounded-full px-3 py-1.5 text-ink hover:text-primary">
              {t('nav.blog')}
            </Link>
            <Link href={path('/products?flash=1')} className="ml-auto flex items-center gap-1 rounded-full bg-sale/10 px-3 py-1.5 font-semibold text-sale hover:bg-sale/15">
              <Zap size={15} className="fill-current" /> {t('nav.flashSale')}
            </Link>
          </div>
        </nav>
      </header>

      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} side="left" title={<Logo className="h-8" />}>
        <div className="p-3">
          <Link href={path('/products')} className="flex items-center justify-between rounded-xl px-3 py-3 font-semibold text-ink hover:bg-mist">
            {t('common.allProducts')} <ChevronRight size={18} className="text-slate-400" />
          </Link>
          <p className="px-3 pt-4 pb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">{t('home.shopBySpace')}</p>
          <div className="grid grid-cols-2 gap-2 px-1">
            {categories.map((c) => (
              <Link key={c.id} href={path(`/products?category=${c.slug}`)} className="flex items-center gap-2 rounded-xl bg-mist px-3 py-3 text-sm font-medium text-ink">
                <CategoryIcon name={c.icon} size={18} className="text-primary" />
                {c.name}
              </Link>
            ))}
          </div>
          <div className="mt-4 border-t border-slate-100 pt-2">
            {[...contentLinks, { label: t('nav.trackOrder'), href: path('/track-order') }, { label: t('nav.faq'), href: path('/faq') }].map((l) => (
              <Link key={l.href} href={l.href} className="flex items-center justify-between rounded-xl px-3 py-3 text-[15px] text-ink hover:bg-mist">
                {l.label} <ChevronRight size={18} className="text-slate-300" />
              </Link>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 px-3 pt-4">
            <a href={`tel:${store.phone}`} className="flex items-center gap-2 font-semibold text-primary">
              <Phone size={16} /> {store.phone}
            </a>
            <LocaleSwitcher className="rounded-full border border-slate-200 px-3 py-1.5 text-ink" />
          </div>
        </div>
      </Drawer>
    </>
  )
}
