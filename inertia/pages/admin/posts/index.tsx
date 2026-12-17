import AdminLayout from '~/layouts/admin'
import { Badge, DateText, DeleteButton, EditLink, EmptyRow, NewButton, PageHeader, Pager, RowActions, Table, Td } from '~/components/admin/ui'

type Meta = { currentPage: number; lastPage: number; total: number }

export default function PostsIndex({ posts, meta }: { posts: { id: number; title: string; slug: string; isActive: boolean; publishedAt: string | null }[]; meta: Meta }) {
  return (
    <>
      <PageHeader title="Bài viết" action={<NewButton href="/admin/posts/create" />} />
      <Table head={['Bài viết', 'Ngày đăng', 'Trạng thái', '']}>
        {posts.length === 0 && <EmptyRow cols={4} />}
        {posts.map((p) => (
          <tr key={p.id}>
            <Td>
              <span className="font-semibold">{p.title}</span>
              <span className="block text-xs text-slate-400">/{p.slug}</span>
            </Td>
            <Td>
              <DateText iso={p.publishedAt} />
            </Td>
            <Td>
              <Badge status={p.isActive ? 'active' : 'inactive'} label={p.isActive ? 'Hiện' : 'Ẩn'} />
            </Td>
            <Td>
              <RowActions>
                <EditLink href={`/admin/posts/${p.id}/edit`} />
                <DeleteButton href={`/admin/posts/${p.id}`} />
              </RowActions>
            </Td>
          </tr>
        ))}
      </Table>
      <Pager meta={meta} />
    </>
  )
}
PostsIndex.layout = [AdminLayout]
