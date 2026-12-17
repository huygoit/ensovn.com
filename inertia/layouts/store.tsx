import Logo from '~/components/logo'
import { type ReactNode } from 'react'
import FlashToasts from '~/components/flash_toasts'
import LocaleSwitcher from '~/components/locale_switcher'
import { useI18n } from '~/hooks/use_i18n'

/**
 * Layout chung cho các trang cửa hàng
 */
export default function StoreLayout({ children }: { children: ReactNode }) {
  const { t } = useI18n()

  return (
    <div className="store flex min-h-screen flex-col bg-white text-brand-ink">
      <header className="sticky top-0 z-10 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Logo size={28} />
          <LocaleSwitcher />
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-100 bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-600">
          <p className="font-medium text-brand-ink">{t('footer.tagline')}</p>
          <p className="mt-2">{t('footer.address')}</p>
          <p className="mt-1">
            <a href="tel:+84852795939" className="hover:text-primary">
              (+84) 852 795 939
            </a>
            {' · '}
            <a href="mailto:mail@ensodana.vn" className="hover:text-primary">
              mail@ensodana.vn
            </a>
          </p>
          <p className="mt-6 text-xs text-slate-400">
            © {new Date().getFullYear()} Enso Dana. {t('footer.rights')}.
          </p>
        </div>
      </footer>

      <FlashToasts />
    </div>
  )
}
