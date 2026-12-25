import { useRef, useState, type ReactNode } from 'react'
import { Link, router, useForm, usePage } from '@inertiajs/react'
import { ArrowLeft, ChevronLeft, ChevronRight, Filter, Languages, Pencil, Plus, Save, Search, Trash2 } from 'lucide-react'
import { formatMoneyInput, formatPrice, moneyDigits } from '~/lib/format'

/**
 * Bộ component dùng chung cho trang quản trị. Admin chỉ dùng tiếng Việt
 * nên chữ hiển thị viết thẳng, không qua hệ thống dịch.
 */

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold">{title}</h1>
        {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function NewButton({ href, label = 'Thêm mới' }: { href: string; label?: string }) {
  return (
    <Link href={href} className="btn-primary btn-sm">
      <Plus size={16} /> {label}
    </Link>
  )
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`card p-5 ${className ?? ''}`}>{children}</div>
}

export function StatCard({ label, value, hint, href, tone = 'primary' }: { label: string; value: ReactNode; hint?: string; href?: string; tone?: 'primary' | 'sale' | 'accent' }) {
  const color = { primary: 'text-primary', sale: 'text-sale', accent: 'text-accent-dark' }[tone]
  const body = (
    <div className="card p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-1 text-2xl font-extrabold ${color}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  )
  return href ? <Link href={href}>{body}</Link> : body
}

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-amber-50 text-amber-700',
  confirmed: 'bg-sky-50 text-sky-700',
  shipping: 'bg-indigo-50 text-indigo-700',
  delivered: 'bg-accent-50 text-accent-dark',
  cancelled: 'bg-slate-100 text-slate-500',
  failed_delivery: 'bg-rose-50 text-sale',
  returned: 'bg-orange-50 text-orange-700',
  paid: 'bg-accent-50 text-accent-dark',
  unpaid: 'bg-amber-50 text-amber-700',
  failed: 'bg-rose-50 text-sale',
  refunded: 'bg-slate-100 text-slate-500',
  approved: 'bg-accent-50 text-accent-dark',
  rejected: 'bg-rose-50 text-sale',
  answered: 'bg-accent-50 text-accent-dark',
  hidden: 'bg-slate-100 text-slate-500',
  new: 'bg-sky-50 text-sky-700',
  contacted: 'bg-indigo-50 text-indigo-700',
  done: 'bg-accent-50 text-accent-dark',
  spam: 'bg-slate-100 text-slate-500',
  active: 'bg-accent-50 text-accent-dark',
  inactive: 'bg-slate-100 text-slate-500',
}

export function Badge({ status, label }: { status: string; label: string }) {
  return <span className={`badge ${STATUS_COLORS[status] ?? 'bg-slate-100 text-slate-600'}`}>{label}</span>
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label?: string }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? 'bg-primary' : 'bg-slate-300'}`}
      >
        <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition ${checked ? 'left-5' : 'left-0.5'}`} />
      </button>
      {label}
    </label>
  )
}

export function SearchForm({ placeholder = 'Tìm kiếm...', extra }: { placeholder?: string; extra?: ReactNode }) {
  const { url } = usePage()
  const current = new URL(url, 'http://x')
  return (
    <form method="get" className="flex flex-wrap items-center gap-2">
      <div className="relative">
        <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" />
        <input name="q" defaultValue={current.searchParams.get('q') ?? ''} placeholder={placeholder} className="input h-10 w-64 pl-9" />
      </div>
      {extra}
      <button type="submit" className="btn-outline h-10 px-4">
        <Filter size={16} /> Lọc
      </button>
    </form>
  )
}

export function SelectFilter({ name, value, options }: { name: string; value?: string | null; options: { value: string; label: string }[] }) {
  return (
    <select name={name} defaultValue={value ?? ''} className="input h-10 w-auto pr-8">
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  )
}

type Meta = { currentPage: number; lastPage: number; total: number }

export function Pager({ meta }: { meta: Meta }) {
  const { url } = usePage()
  if (meta.lastPage <= 1) return null
  const current = new URL(url, 'http://x')
  const href = (page: number) => {
    current.searchParams.set('page', String(page))
    return current.pathname + current.search
  }
  return (
    <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
      <span>Tổng {meta.total}</span>
      <div className="flex items-center gap-1">
        {meta.currentPage > 1 && (
          <Link href={href(meta.currentPage - 1)} className="rounded-lg p-2 hover:bg-slate-100" aria-label="Trang trước">
            <ChevronLeft size={16} />
          </Link>
        )}
        <span className="px-2">
          {meta.currentPage}/{meta.lastPage}
        </span>
        {meta.currentPage < meta.lastPage && (
          <Link href={href(meta.currentPage + 1)} className="rounded-lg p-2 hover:bg-slate-100" aria-label="Trang sau">
            <ChevronRight size={16} />
          </Link>
        )}
      </div>
    </div>
  )
}

export function EmptyRow({ cols, text = 'Chưa có dữ liệu' }: { cols: number; text?: string }) {
  return (
    <tr>
      <td colSpan={cols} className="px-4 py-10 text-center text-sm text-slate-400">
        {text}
      </td>
    </tr>
  )
}

export function Money({ value }: { value: number }) {
  return <span className="whitespace-nowrap tabular-nums">{formatPrice(value)}</span>
}

export function DateText({ iso }: { iso: string | null }) {
  if (!iso) return <span className="text-slate-400">—</span>
  const d = new Date(iso)
  return (
    <span className="whitespace-nowrap text-slate-500">
      {d.toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric' })}
    </span>
  )
}

/**
 * Nút xoá có xác nhận, dùng cho mọi danh sách
 */
export function DeleteButton({ href, label = 'Xoá', confirm = 'Xoá mục này?', className }: { href: string; label?: string; confirm?: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.confirm(confirm) && router.delete(href, { preserveScroll: true })}
      className={`rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-sale ${className ?? ''}`}
      aria-label={label}
      title={label}
    >
      <Trash2 size={16} />
    </button>
  )
}

export function RowActions({ children }: { children: ReactNode }) {
  return <div className="flex items-center justify-end gap-1">{children}</div>
}

export function EditLink({ href }: { href: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-primary hover:bg-primary-50">
      <Pencil size={14} /> Sửa
    </Link>
  )
}

/**
 * Form dùng chung cho trang tạo/sửa: tự gắn lỗi, nút lưu, nút xoá
 */
export function ResourceForm({
  action,
  method = 'post',
  children,
  destroy,
  back,
  stickyActions = false,
}: {
  action: string
  method?: 'post' | 'put'
  children: ReactNode
  destroy?: string
  back?: string
  stickyActions?: boolean
}) {
  const form = useForm({})
  const actions = (
    <>
      <button type="submit" disabled={form.processing} className="btn-primary">
        <Save size={16} /> {form.processing ? 'Đang lưu...' : 'Lưu'}
      </button>
      {back && (
        <Link href={back} className="btn-ghost">
          <ArrowLeft size={16} /> Quay lại
        </Link>
      )}
      {destroy && (
        <button
          type="button"
          onClick={() => window.confirm('Xoá vĩnh viễn?') && router.delete(destroy)}
          className="btn-ghost ml-auto text-sale hover:bg-rose-50"
        >
          <Trash2 size={16} /> Xoá
        </button>
      )}
    </>
  )

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        form.transform(() => data)
        method === 'put' ? form.put(action) : form.post(action)
      }}
      className={stickyActions ? 'space-y-5 pb-24' : 'space-y-5'}
    >
      {children}
      {stickyActions ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-2">{actions}</div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">{actions}</div>
      )}
    </form>
  )
}

export function FieldError({ name }: { name: string }) {
  const { errors } = usePage().props as { errors: Record<string, string> }
  const message = errors[name]
  return message ? <p className="field-error">{message}</p> : null
}

export function LangTabs({ children }: { children: (lang: 'vi' | 'en') => ReactNode }) {
  const { url } = usePage()
  const lang = (new URL(url, 'http://x').searchParams.get('lang') === 'en' ? 'en' : 'vi') as 'vi' | 'en'
  return (
    <div>
      <div className="mb-4 flex gap-1 rounded-full bg-mist p-1 text-sm font-semibold" style={{ width: 'fit-content' }}>
        {(['vi', 'en'] as const).map((l) => (
          <a
            key={l}
            href={`?lang=${l}`}
            onClick={(e) => {
              e.preventDefault()
              const u = new URL(location.href)
              u.searchParams.set('lang', l)
              history.replaceState(null, '', u)
              ;(e.currentTarget.parentElement?.parentElement as HTMLElement).dataset.lang = l
              document.querySelectorAll<HTMLElement>('[data-lang-panel]').forEach((el) => {
                el.hidden = el.dataset.langPanel !== l
              })
              e.currentTarget.parentElement?.querySelectorAll('a').forEach((a) => a.classList.remove('bg-white', 'text-primary', 'shadow-sm'))
              e.currentTarget.classList.add('bg-white', 'text-primary', 'shadow-sm')
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 ${lang === l ? 'bg-white text-primary shadow-sm' : 'text-slate-500'}`}
          >
            <Languages size={14} /> {l === 'vi' ? 'Tiếng Việt' : 'English'}
          </a>
        ))}
      </div>
      {(['vi', 'en'] as const).map((l) => (
        <div key={l} data-lang-panel={l} hidden={l !== lang}>
          {children(l)}
        </div>
      ))}
    </div>
  )
}

/**
 * Ô nhập tiền VND, hiện dấu chấm hàng nghìn. Trường ẩn gửi số nguyên lên máy chủ.
 */
export function MoneyInput({
  label,
  name,
  defaultValue,
  required,
  hint,
  className,
  placeholder,
}: {
  label?: string
  name: string
  defaultValue?: string | number | null
  required?: boolean
  hint?: string
  className?: string
  placeholder?: string
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [display, setDisplay] = useState(() => formatMoneyInput(defaultValue))

  const onChange = (value: string, caret: number) => {
    const digitsBefore = moneyDigits(value.slice(0, caret)).length
    const next = formatMoneyInput(value)
    setDisplay(next)
    requestAnimationFrame(() => {
      const el = inputRef.current
      if (!el) return
      let seen = 0
      let pos = 0
      while (pos < next.length && seen < digitsBefore) {
        if (/\d/.test(next[pos])) seen++
        pos++
      }
      el.setSelectionRange(pos, pos)
    })
  }

  const field = (
    <>
      <input type="hidden" name={name} value={moneyDigits(display)} />
      <input
        ref={inputRef}
        id={name}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        required={required}
        placeholder={placeholder}
        value={display}
        onChange={(e) => onChange(e.target.value, e.target.selectionStart ?? e.target.value.length)}
        className={`input tabular-nums ${className ?? ''}`}
      />
    </>
  )

  if (!label) {
    return (
      <div>
        {field}
        <FieldError name={name} />
      </div>
    )
  }

  return (
    <div>
      <label className="label" htmlFor={name}>
        {label}
      </label>
      {field}
      {hint && <p className="mt-1 text-[13px] text-slate-500">{hint}</p>}
      <FieldError name={name} />
    </div>
  )
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; hint?: string }) {
  const { label, name, hint, className, ...rest } = props
  return (
    <div>
      <label className="label" htmlFor={name}>
        {label}
      </label>
      <input id={name} name={name} className={`input ${className ?? ''}`} {...rest} />
      {hint && <p className="mt-1 text-[13px] text-slate-500">{hint}</p>}
      <FieldError name={name} />
    </div>
  )
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; name: string; hint?: string }) {
  const { label, name, hint, ...rest } = props
  return (
    <div>
      <label className="label" htmlFor={name}>
        {label}
      </label>
      <textarea id={name} name={name} className="input" {...rest} />
      {hint && <p className="mt-1 text-[13px] text-slate-500">{hint}</p>}
      <FieldError name={name} />
    </div>
  )
}

export function SelectInput({ label, name, options, value, hint }: { label: string; name: string; options: { value: string | number; label: string }[]; value?: string | number | null; hint?: string }) {
  return (
    <div>
      <label className="label" htmlFor={name}>
        {label}
      </label>
      <select id={name} name={name} defaultValue={value ?? ''} className="input">
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hint && <p className="mt-1 text-[13px] text-slate-500">{hint}</p>}
      <FieldError name={name} />
    </div>
  )
}

export function CheckInput({ label, name, checked, hint }: { label: string; name: string; checked?: boolean; hint?: string }) {
  return (
    <label className="flex items-start gap-2.5 text-sm text-ink">
      <input type="checkbox" name={name} value="1" defaultChecked={checked} className="mt-0.5 size-4 accent-primary" />
      <span>
        {label}
        {hint && <span className="block text-[13px] text-slate-500">{hint}</span>}
      </span>
    </label>
  )
}

export function FileInput({ label, name, current, hint }: { label: string; name: string; current?: string | null; hint?: string }) {
  return (
    <div>
      <label className="label" htmlFor={name}>
        {label}
      </label>
      {current && <img src={current} alt="" className="mb-2 h-20 rounded-xl object-cover" />}
      <input id={name} name={name} type="file" accept="image/*" className="block text-sm text-slate-500 file:mr-3 file:rounded-full file:border-0 file:bg-primary-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary" />
      {hint && <p className="mt-1 text-[13px] text-slate-500">{hint}</p>}
      <FieldError name={name} />
    </div>
  )
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-[13px] text-slate-500">
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-medium whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">{children}</tbody>
      </table>
    </div>
  )
}

export function Td({ children, className }: { children: ReactNode; className?: string }) {
  return <td className={`px-4 py-3 align-middle ${className ?? ''}`}>{children}</td>
}
