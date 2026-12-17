import { Link, usePage } from '@inertiajs/react'

const LOCALES = ['vi', 'en'] as const

/**
 * Đổi ngôn ngữ bằng cách thay tiền tố /vi hoặc /en trên URL hiện tại
 */
export default function LocaleSwitcher() {
  const { url, props } = usePage()

  return (
    <div className="flex items-center gap-1 text-sm font-medium">
      {LOCALES.map((locale) => (
        <Link
          key={locale}
          href={url.replace(/^\/(vi|en)(?=\/|\?|$)/, `/${locale}`)}
          aria-current={props.locale === locale ? 'true' : undefined}
          className="rounded px-2 py-1 uppercase text-slate-500 hover:text-primary aria-[current]:bg-primary/10 aria-[current]:text-primary"
        >
          {locale}
        </Link>
      ))}
    </div>
  )
}
