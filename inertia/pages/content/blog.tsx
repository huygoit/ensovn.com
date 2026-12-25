import { Newspaper } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { PostCard } from '~/pages/home'
import { Breadcrumbs, EmptyState, Pagination } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

type Post = { id: number; slug: string; title: string; excerpt: string; cover: string | null; publishedAt: string }

export default function Blog({ posts, meta }: { posts: Post[]; meta: { currentPage: number; lastPage: number } }) {
  const { t, path } = useI18n()
  return (
    <StoreLayout>
      <Seo title={t('pages.blogTitle')} description={t('pages.blogSub')} noindex={meta.currentPage > 1} />
      <div className="container-page pb-10">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: t('pages.blogTitle') }]} />
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold sm:text-4xl">{t('pages.blogTitle')}</h1>
          <p className="mt-2 text-slate-500">{t('pages.blogSub')}</p>
        </div>
        {posts.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        ) : (
          <EmptyState icon={<Newspaper size={34} />} title={t('pages.blogTitle')} />
        )}
        <Pagination meta={meta} hrefFor={(page) => `${path('/blog')}?page=${page}`} />
      </div>
    </StoreLayout>
  )
}
