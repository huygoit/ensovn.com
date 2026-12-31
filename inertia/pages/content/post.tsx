import { usePage } from '@inertiajs/react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { PostCard } from '~/pages/home'
import { ProductGrid } from '~/components/product_card'
import { Breadcrumbs, SectionHeading } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { formatDate } from '~/lib/format'
import type { ProductCardData } from '~/types'

type Post = { id: number; slug: string; title: string; excerpt: string; cover: string | null; publishedAt: string }
type Props = { post: Post & { html: string; coverLarge: string | null }; others: Post[]; products: ProductCardData[]; alternates: Record<string, string> }

export default function BlogPost({ post, others, products, alternates }: Props) {
  const { t, path, locale } = useI18n()
  const { appUrl } = usePage().props
  return (
    <StoreLayout>
      <Seo
        title={post.title}
        description={post.excerpt}
        image={post.coverLarge}
        type="article"
        alternates={alternates}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          'headline': post.title,
          'description': post.excerpt,
          'datePublished': post.publishedAt,
          'mainEntityOfPage': appUrl + alternates[locale],
          'image': post.coverLarge ? appUrl + post.coverLarge : undefined,
          'author': { '@type': 'Organization', 'name': 'Enso' },
          'publisher': { '@type': 'Organization', 'name': 'Enso' },
        }}
      />
      <div className="container-page pb-10">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: t('pages.blogTitle'), href: path('/blog') }, { label: post.title }]} />
        <article className="mx-auto max-w-3xl">
          <time className="text-sm text-slate-400">{formatDate(post.publishedAt, locale)}</time>
          <h1 className="mt-2 text-3xl leading-tight font-extrabold sm:text-4xl">{post.title}</h1>
          {post.excerpt && <p className="mt-4 text-lg text-slate-600">{post.excerpt}</p>}
          {post.coverLarge && <img src={post.coverLarge} alt={post.title} className="mt-6 w-full rounded-3xl" />}
          <div className="prose-enso mt-8" dangerouslySetInnerHTML={{ __html: post.html }} />
        </article>
        {products.length > 0 && (
          <section className="mt-14">
            <SectionHeading title={t('home.bestSellers')} href={path('/products')} />
            <ProductGrid products={products} />
          </section>
        )}
        {others.length > 0 && (
          <section className="mt-14">
            <SectionHeading title={t('pages.blogTitle')} href={path('/blog')} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </StoreLayout>
  )
}
