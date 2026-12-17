import AdminLayout from '~/layouts/admin'
import { Card, CheckInput, FileInput, LangTabs, PageHeader, ResourceForm, TextArea, TextInput } from '~/components/admin/ui'

type Lang = { vi: string; en: string }

export default function PostForm({ post }: { post: { id: number; title: Lang; slug: Lang; excerpt: Lang | null; content: Lang; isActive: boolean; publishedAt: string; cover: string | null } | null }) {
  const action = post ? `/admin/posts/${post.id}` : '/admin/posts'
  return (
    <>
      <PageHeader title={post ? post.title.vi : 'Viết bài mới'} />
      <ResourceForm action={action} method={post ? 'put' : 'post'} destroy={post ? `/admin/posts/${post.id}` : undefined} back="/admin/posts">
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <LangTabs>
              {(l) => (
                <div className="space-y-4">
                  <TextInput label="Tiêu đề" name={`title_${l}`} defaultValue={post?.title[l]} required={l === 'vi'} />
                  <TextInput label="Đường dẫn (slug)" name={`slug_${l}`} defaultValue={post?.slug[l]} />
                  <TextArea label="Tóm tắt" name={`excerpt_${l}`} defaultValue={post?.excerpt?.[l]} rows={2} />
                  <TextArea label="Nội dung (Markdown)" name={`content_${l}`} defaultValue={post?.content[l]} rows={16} />
                </div>
              )}
            </LangTabs>
          </Card>
          <Card className="space-y-4">
            <TextInput label="Ngày đăng" name="publishedAt" type="datetime-local" defaultValue={post?.publishedAt} />
            <FileInput label="Ảnh bìa" name="cover" current={post?.cover} />
            <CheckInput label="Đang hiển thị" name="isActive" checked={post?.isActive ?? true} />
          </Card>
        </div>
      </ResourceForm>
    </>
  )
}
PostForm.layout = [AdminLayout]
