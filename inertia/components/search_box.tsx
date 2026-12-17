import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, router } from '@inertiajs/react'
import { Search, X } from 'lucide-react'
import { ProductImage } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { formatPrice } from '~/lib/format'

type Suggestion = { id: number; name: string; slug: string; image: string | null; icon: string; price: number }

/**
 * Ô tìm kiếm có gợi ý sản phẩm, gọi API sau 250ms ngừng gõ
 */
export default function SearchBox({ initial = '' }: { initial?: string }) {
  const { t, path, locale } = useI18n()
  const [q, setQ] = useState(initial)
  const [items, setItems] = useState<Suggestion[]>([])
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    const keyword = q.trim()
    if (keyword.length < 2) {
      setItems([])
      return
    }
    const controller = new AbortController()
    const timer = setTimeout(() => {
      fetch(`/${locale}/search/suggest?q=${encodeURIComponent(keyword)}`, { signal: controller.signal })
        .then((r) => r.json())
        .then((data) => setItems(data))
        .catch(() => {})
    }, 250)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [q])

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  useEffect(() => router.on('navigate', () => setOpen(false)), [])

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!q.trim()) return
    router.get(path('/products'), { q: q.trim() })
  }

  return (
    <form ref={boxRef} onSubmit={submit} role="search" className="relative w-full">
      <Search size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={q}
        onChange={(e) => {
          setQ(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        placeholder={t('common.searchPlaceholder')}
        aria-label={t('common.search')}
        className="h-11 w-full rounded-full border border-slate-200 bg-mist pr-10 pl-11 text-[15px] text-ink transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {q && (
        <button type="button" onClick={() => setQ('')} className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-ink" aria-label={t('common.close')}>
          <X size={16} />
        </button>
      )}

      {open && items.length > 0 && (
        <div className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <p className="px-4 pt-3 pb-1 text-xs font-semibold tracking-wide text-slate-400 uppercase">{t('catalog.suggestions')}</p>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <Link href={path(`/products/${item.slug}`)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-mist">
                  <span className="size-11 shrink-0 overflow-hidden rounded-lg">
                    <ProductImage src={item.image} alt={item.name} icon={item.icon} />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{item.name}</span>
                  <span className="text-sm font-semibold text-primary">{formatPrice(item.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <button type="submit" className="w-full border-t border-slate-100 px-4 py-3 text-left text-sm font-semibold text-primary hover:bg-mist">
            {t('catalog.viewAllResults')} →
          </button>
        </div>
      )}
    </form>
  )
}
