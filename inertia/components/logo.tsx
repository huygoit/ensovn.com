import { Link } from '@inertiajs/react'
import { useI18n } from '~/hooks/use_i18n'

export default function Logo({ className = 'h-10' }: { className?: string }) {
  const { path } = useI18n()
  return (
    <Link href={path('/')} className="inline-flex shrink-0 items-center" aria-label="Enso">
      <img src="/images/logo-enso.png" alt="Enso" className={`w-auto ${className}`} />
    </Link>
  )
}
