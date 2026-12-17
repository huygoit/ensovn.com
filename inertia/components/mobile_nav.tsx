import { Link, usePage } from '@inertiajs/react'
import { Grid2x2, Heart, House, ShoppingBag, User } from 'lucide-react'
import { openCartDrawer } from '~/components/cart_drawer'
import { useI18n } from '~/hooks/use_i18n'

/**
 * Thanh điều hướng cố định dưới màn hình trên mobile
 */
export default function MobileNav() {
  const { t, path, locale } = useI18n()
  const { url, props } = usePage()
  const current = url.split('?')[0]
  const item = 'flex flex-1 flex-col items-center gap-0.5 pt-2 pb-1.5 text-[10.5px] font-medium'
  const active = (href: string) => (current === href ? 'text-primary' : 'text-slate-500')

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden" aria-label="mobile">
      <div className="flex">
        <Link href={path('/')} className={`${item} ${active(`/${locale}`)}`}>
          <House size={21} /> {t('common.home')}
        </Link>
        <Link href={path('/products')} className={`${item} ${active(path('/products'))}`}>
          <Grid2x2 size={21} /> {t('common.products')}
        </Link>
        <button type="button" onClick={openCartDrawer} className={`${item} relative text-slate-500`}>
          <span className="relative">
            <ShoppingBag size={21} />
            {props.cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-sale px-1 text-[9px] font-bold text-white">
                {props.cartCount}
              </span>
            )}
          </span>
          {t('common.cart')}
        </button>
        <Link href={path('/account/wishlist')} className={`${item} ${active(path('/account/wishlist'))}`}>
          <Heart size={21} /> {t('common.wishlist')}
        </Link>
        <Link href={props.user ? path('/account') : path('/login')} className={`${item} ${active(path('/account'))}`}>
          <User size={21} /> {t('common.account')}
        </Link>
      </div>
    </nav>
  )
}
