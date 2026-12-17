import { useEffect, useState } from 'react'
import { Link, router, usePage } from '@inertiajs/react'
import { Cookie } from 'lucide-react'
import { useI18n } from '~/hooks/use_i18n'
import { getConsent, loadTrackers, setConsent, trackPageView } from '~/lib/analytics'

/**
 * Hỏi đồng ý cookie phân tích (Nghị định 13/2023), chỉ nạp GA4/Pixel khi khách đồng ý
 */
export default function CookieConsent() {
  const { t, path } = useI18n()
  const { analytics, footerPages } = usePage().props
  const [visible, setVisible] = useState(false)
  const hasTrackers = Boolean(analytics.ga4Id || analytics.metaPixelId)
  const privacy = footerPages.find((p) => p.slug.includes('bao-mat') || p.slug.includes('privacy'))

  useEffect(() => {
    const consent = getConsent()
    if (consent === 'granted') start()
    else if (consent === null && hasTrackers) setVisible(true)
  }, [])

  function start() {
    loadTrackers(analytics.ga4Id, analytics.metaPixelId)
    trackPageView()
    return router.on('navigate', () => trackPageView())
  }

  function choose(value: 'granted' | 'denied') {
    setConsent(value)
    setVisible(false)
    if (value === 'granted') start()
  }

  if (!visible) return null
  return (
    <div className="fixed inset-x-3 bottom-20 z-40 mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:bottom-5 sm:p-5">
      <div className="flex gap-3">
        <Cookie size={22} className="mt-0.5 shrink-0 text-primary" />
        <p className="text-sm text-slate-600">
          {t('cookie.text')}{' '}
          {privacy && (
            <Link href={path(`/pages/${privacy.slug}`)} className="font-medium text-primary underline">
              {t('cookie.policy')}
            </Link>
          )}
        </p>
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <button type="button" className="btn-ghost btn-sm" onClick={() => choose('denied')}>
          {t('cookie.decline')}
        </button>
        <button type="button" className="btn-primary btn-sm" onClick={() => choose('granted')}>
          {t('cookie.accept')}
        </button>
      </div>
    </div>
  )
}
