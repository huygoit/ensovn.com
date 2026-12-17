declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

const CONSENT_KEY = 'enso_cookie_consent'

export function getConsent(): 'granted' | 'denied' | null {
  if (typeof window === 'undefined') return null
  return (localStorage.getItem(CONSENT_KEY) as 'granted' | 'denied' | null) ?? null
}

export function setConsent(value: 'granted' | 'denied') {
  localStorage.setItem(CONSENT_KEY, value)
}

/**
 * Nạp GA4 và Meta Pixel, chỉ gọi khi khách đã đồng ý cookie phân tích
 */
export function loadTrackers(ga4Id?: string, pixelId?: string) {
  if (ga4Id && !window.gtag) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`
    document.head.appendChild(script)
    window.dataLayer = window.dataLayer || []
    window.gtag = function () {
      // gtag yêu cầu đẩy nguyên đối tượng arguments
      window.dataLayer!.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', ga4Id, { send_page_view: false })
  }
  if (pixelId && !window.fbq) {
    const queue: unknown[] = []
    const fbq: any = function (...args: unknown[]) {
      fbq.callMethod ? fbq.callMethod(...args) : queue.push(args)
    }
    fbq.queue = queue
    fbq.loaded = true
    fbq.version = '2.0'
    fbq.push = fbq
    window.fbq = fbq
    ;(window as any)._fbq = fbq
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(script)
    fbq('init', pixelId)
  }
}

export function trackPageView() {
  window.gtag?.('event', 'page_view', { page_location: location.href, page_title: document.title })
  window.fbq?.('track', 'PageView')
}

type EventData = { id?: number | string; name?: string; price?: number; quantity?: number; value?: number; orderCode?: string }

/**
 * Sự kiện thương mại điện tử chuẩn cho GA4 và Pixel
 */
export function trackEvent(name: 'view_item' | 'add_to_cart' | 'begin_checkout' | 'purchase', data: EventData) {
  if (typeof window === 'undefined') return
  const value = data.value ?? (data.price ?? 0) * (data.quantity ?? 1)
  window.gtag?.('event', name, {
    currency: 'VND',
    value,
    transaction_id: data.orderCode,
    items: data.id ? [{ item_id: String(data.id), item_name: data.name, price: data.price, quantity: data.quantity ?? 1 }] : undefined,
  })
  const pixelName = { view_item: 'ViewContent', add_to_cart: 'AddToCart', begin_checkout: 'InitiateCheckout', purchase: 'Purchase' }[name]
  window.fbq?.('track', pixelName, { currency: 'VND', value, content_ids: data.id ? [String(data.id)] : undefined, content_type: 'product' })
}
