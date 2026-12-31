import { Head, usePage } from '@inertiajs/react'

type SeoProps = {
  title: string
  description?: string
  image?: string | null
  type?: 'website' | 'product' | 'article'
  // Đường dẫn tương đương ở từng ngôn ngữ, ví dụ { vi: '/vi/products/tu-lanh', en: '/en/products/fridge' }
  alternates?: Record<string, string>
  jsonLd?: object | object[]
  noindex?: boolean
}

/**
 * Thẻ meta SEO: canonical, hreflang, Open Graph, schema.org
 */
export default function Seo(props: SeoProps) {
  const { url, props: shared } = usePage()
  const base = shared.appUrl.replace(/\/$/, '')
  const pathOnly = url.split('?')[0].replace(/\/+$/, '') || '/'
  const canonical = base + (props.alternates?.[shared.locale] ?? pathOnly)
  const image = props.image ? (props.image.startsWith('http') ? props.image : base + props.image) : `${base}/images/logo-enso.png`
  const alternates = props.alternates ?? {
    vi: pathOnly.replace(/^\/(vi|en)/, '/vi'),
    en: pathOnly.replace(/^\/(vi|en)/, '/en'),
  }
  return (
    <Head title={props.title}>
      {props.description && <meta name="description" content={props.description} />}
      {props.noindex && <meta name="robots" content="noindex, follow" />}
      <link rel="canonical" href={canonical} />
      {Object.entries(alternates).map(([lang, href]) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={base + href} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={base + alternates.vi} />
      <meta property="og:site_name" content="Enso" />
      <meta property="og:type" content={props.type === 'product' ? 'product' : props.type ?? 'website'} />
      <meta property="og:title" content={props.title} />
      {props.description && <meta property="og:description" content={props.description} />}
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content={shared.locale === 'en' ? 'en_US' : 'vi_VN'} />
      <meta property="og:locale:alternate" content={shared.locale === 'en' ? 'vi_VN' : 'en_US'} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={props.title} />
      {props.description && <meta name="twitter:description" content={props.description} />}
      <meta name="twitter:image" content={image} />
      {props.jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(props.jsonLd).replace(/</g, '\\u003c') }} />
      )}
    </Head>
  )
}
