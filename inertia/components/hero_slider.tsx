import { useEffect, useRef, useState } from 'react'
import { Link } from '@inertiajs/react'
import { ArrowRight, ChevronLeft, ChevronRight, Leaf } from 'lucide-react'
import { useI18n } from '~/hooks/use_i18n'

export type BannerData = {
  id: number
  title: string
  subtitle: string
  ctaLabel: string
  linkUrl: string | null
  image: string | null
  mobileImage: string | null
}

const GRADIENTS = [
  'from-primary via-primary-light to-sky-400',
  'from-accent-dark via-accent to-emerald-400',
  'from-ink via-primary-dark to-primary',
]

/**
 * Banner trượt: vuốt trên mobile bằng scroll-snap, tự chuyển sau 6 giây
 */
export default function HeroSlider({ banners }: { banners: BannerData[] }) {
  const { path } = useI18n()
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  function go(next: number) {
    const track = trackRef.current
    if (!track) return
    const target = (next + banners.length) % banners.length
    track.scrollTo({ left: target * track.clientWidth, behavior: 'smooth' })
  }

  useEffect(() => {
    if (paused || banners.length < 2) return
    const timer = setInterval(() => go(index + 1), 6000)
    return () => clearInterval(timer)
  }, [index, paused, banners.length])

  if (!banners.length) return null

  return (
    <section className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
      <div
        ref={trackRef}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="scrollbar-none flex snap-x snap-mandatory overflow-x-auto rounded-3xl"
      >
        {banners.map((b, i) => {
          const Heading = i === 0 ? 'h1' : 'h2'
          return (
          <div key={b.id} className="relative w-full shrink-0 snap-center" aria-roledescription="slide" aria-label={`${i + 1}/${banners.length}`}>
            {b.image ? (
              <Link href={b.linkUrl ? path(b.linkUrl) : '#'} className="block">
                {i === 0 && <h1 className="sr-only">{b.title}</h1>}
                <picture>
                  {b.mobileImage && <source media="(max-width: 640px)" srcSet={b.mobileImage} />}
                  <img src={b.image} alt={b.title} className="aspect-[4/3] w-full object-cover sm:aspect-[21/8]" loading={i === 0 ? 'eager' : 'lazy'} />
                </picture>
              </Link>
            ) : (
              <div className={`relative flex min-h-[340px] items-center overflow-hidden bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]} sm:min-h-[400px] lg:min-h-[440px]`}>
                <Beads />
                <div className="relative max-w-2xl px-6 py-12 sm:px-12 lg:px-16">
                  <span className="badge mb-4 bg-white/15 text-white ring-1 ring-white/25 backdrop-blur">
                    <Leaf size={13} /> Enso · 100% natural
                  </span>
                  <Heading className="text-[28px] leading-tight font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">{b.title}</Heading>
                  {b.subtitle && <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/90 sm:text-lg">{b.subtitle}</p>}
                  {b.ctaLabel && b.linkUrl && (
                    <Link href={path(b.linkUrl)} className="btn btn-lg mt-7 bg-white text-primary shadow-lg hover:bg-highlight hover:text-ink">
                      {b.ctaLabel} <ArrowRight size={18} />
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
          )
        })}
      </div>

      {banners.length > 1 && (
        <>
          <button type="button" onClick={() => go(index - 1)} className="absolute top-1/2 left-3 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-ink shadow backdrop-blur hover:bg-white md:flex" aria-label="previous">
            <ChevronLeft size={20} />
          </button>
          <button type="button" onClick={() => go(index + 1)} className="absolute top-1/2 right-3 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-ink shadow backdrop-blur hover:bg-white md:flex" aria-label="next">
            <ChevronRight size={20} />
          </button>
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
            {banners.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-7 bg-white' : 'w-2 bg-white/50'}`}
                aria-label={`slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

/**
 * Hoạ tiết hạt khử mùi trang trí cho banner chưa có ảnh
 */
function Beads() {
  const beads = [
    [78, 18, 120], [88, 62, 80], [66, 70, 150], [94, 30, 46], [72, 42, 36], [58, 20, 28], [84, 86, 56],
  ]
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {beads.map(([x, y, size], i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gradient-to-br from-white/40 to-white/5 ring-1 ring-white/30 max-sm:opacity-40"
          style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, transform: 'translate(-50%,-50%)' }}
        />
      ))}
    </div>
  )
}
