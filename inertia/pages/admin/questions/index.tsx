import { useState } from 'react'
import { useForm } from '@inertiajs/react'
import { EyeOff, MessageSquareReply, Send, X } from 'lucide-react'
import AdminLayout from '~/layouts/admin'
import { Badge, DateText, DeleteButton, PageHeader, Pager, SearchForm, SelectFilter } from '~/components/admin/ui'

const STATUS: Record<string, string> = { pending: 'Chờ trả lời', answered: 'Đã trả lời', hidden: 'Đã ẩn' }
type Row = { id: number; authorName: string; email: string | null; question: string; answer: string | null; status: string; product: string; createdAt: string }

export default function QuestionsIndex({ questions, meta, filters }: { questions: Row[]; meta: { currentPage: number; lastPage: number; total: number }; filters: { status: string } }) {
  return (
    <>
      <PageHeader title="Hỏi đáp sản phẩm" subtitle={`${meta.total} câu hỏi`} />
      <div className="mb-4">
        <SearchForm extra={<SelectFilter name="status" value={filters.status} options={[{ value: '', label: 'Tất cả' }, ...Object.entries(STATUS).map(([value, label]) => ({ value, label }))]} />} />
      </div>
      <div className="space-y-3">
        {questions.length === 0 && <p className="card px-4 py-10 text-center text-sm text-slate-400">Chưa có câu hỏi</p>}
        {questions.map((q) => (
          <QuestionCard key={q.id} question={q} />
        ))}
      </div>
      <Pager meta={meta} />
    </>
  )
}

function QuestionCard({ question }: { question: Row }) {
  const [open, setOpen] = useState(false)
  const form = useForm({ answer: question.answer ?? '', status: 'answered' })
  return (
    <div className="card p-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold">{question.authorName}</span>
        <span className="text-slate-400">{question.product}</span>
        <Badge status={question.status} label={STATUS[question.status] ?? question.status} />
        <span className="ml-auto text-xs text-slate-400">
          <DateText iso={question.createdAt} />
        </span>
      </div>
      <p className="mt-2 text-sm">{question.question}</p>
      {question.answer && <p className="mt-2 rounded-lg bg-accent-50 px-3 py-2 text-sm text-accent-dark">Đã trả lời: {question.answer}</p>}
      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={() => setOpen(!open)} className="btn-outline btn-sm">
          {open ? <X size={15} /> : <MessageSquareReply size={15} />} {open ? 'Đóng' : 'Trả lời'}
        </button>
        <DeleteButton href={`/admin/questions/${question.id}`} />
      </div>
      {open && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            form.transform((d) => d)
            form.put(`/admin/questions/${question.id}`, { preserveScroll: true })
          }}
          className="mt-3 space-y-2"
        >
          <textarea value={form.data.answer} onChange={(e) => form.setData('answer', e.target.value)} rows={3} className="input" placeholder="Câu trả lời hiển thị công khai" required />
          <div className="flex gap-2">
            <button type="submit" disabled={form.processing} className="btn-primary btn-sm">
              <Send size={15} /> Đăng câu trả lời
            </button>
            <button
              type="button"
              onClick={() => {
                form.transform((d) => ({ ...d, status: 'hidden' }))
                form.put(`/admin/questions/${question.id}`, { preserveScroll: true })
              }}
              className="btn-ghost btn-sm"
            >
              <EyeOff size={15} /> Ẩn câu hỏi
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

QuestionsIndex.layout = [AdminLayout]
