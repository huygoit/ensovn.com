import { useEffect, useRef } from 'react'
import { usePage } from '@inertiajs/react'

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string
      remove: (id: string) => void
    }
  }
}

let loader: Promise<void> | null = null
function loadScript() {
  loader ??= new Promise((resolve) => {
    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true
    script.onload = () => resolve()
    document.head.appendChild(script)
  })
  return loader
}

/**
 * Widget Cloudflare Turnstile chống spam. Chưa cấu hình site key thì không hiển thị gì.
 */
export default function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const { turnstileSiteKey, locale } = usePage().props
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!turnstileSiteKey || !ref.current) return
    let widgetId: string | null = null
    loadScript().then(() => {
      if (!ref.current || !window.turnstile) return
      widgetId = window.turnstile.render(ref.current, {
        'sitekey': turnstileSiteKey,
        'language': locale,
        'callback': onToken,
        'expired-callback': () => onToken(''),
      })
    })
    return () => {
      if (widgetId) window.turnstile?.remove(widgetId)
    }
  }, [turnstileSiteKey])

  if (!turnstileSiteKey) return null
  return <div ref={ref} className="min-h-[65px]" />
}
