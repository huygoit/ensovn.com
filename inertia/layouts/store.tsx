import { type ReactNode } from 'react'
import { usePage } from '@inertiajs/react'
import Header from '~/components/header'
import Footer from '~/components/footer'
import MobileNav from '~/components/mobile_nav'
import CartDrawer from '~/components/cart_drawer'
import FlashToasts from '~/components/flash_toasts'
import CookieConsent from '~/components/cookie_consent'

/**
 * Layout chung cho các trang cửa hàng. hideMobileNav dùng cho trang có thanh
 * mua hàng cố định riêng (chi tiết sản phẩm, thanh toán).
 */
export default function StoreLayout({ children, hideMobileNav }: { children: ReactNode; hideMobileNav?: boolean }) {
  const { social } = usePage().props
  const zalo = social.zalo ? `https://zalo.me/${social.zalo.replace(/\D/g, '')}` : null

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      {!hideMobileNav && <MobileNav />}
      <CartDrawer />
      <CookieConsent />
      <FlashToasts />

      <div className={`fixed right-3 z-20 flex flex-col gap-2.5 ${hideMobileNav ? 'bottom-24' : 'bottom-20'} lg:right-5 lg:bottom-6`}>
        {social.messenger && (
          <a href={social.messenger} target="_blank" rel="noopener noreferrer" aria-label="Messenger" className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-violet-500 text-white shadow-lg transition hover:scale-105">
            <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
              <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78c.02.57.6.94 1.12.71l1.99-.88c.17-.07.36-.09.53-.04.91.25 1.89.39 2.9.39 5.64 0 10-4.13 10-9.7S17.64 2 12 2zm6 7.46-2.94 4.66c-.47.74-1.47.93-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66c.47-.74 1.47-.93 2.17-.4l2.34 1.75c.21.16.51.16.72 0l3.16-2.4c.42-.32.97.18.69.63z" />
            </svg>
          </a>
        )}
        {zalo && (
          <a href={zalo} target="_blank" rel="noopener noreferrer" aria-label="Zalo" className="flex size-12 items-center justify-center rounded-full bg-[#0068ff] text-[13px] font-extrabold text-white shadow-lg transition hover:scale-105">
            Zalo
          </a>
        )}
      </div>
    </div>
  )
}
