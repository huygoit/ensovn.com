import { type ReactNode, useState } from 'react'
import { Link, router, usePage } from '@inertiajs/react'
import {
  BadgeCheck,
  Building2,
  ClipboardList,
  FileText,
  Gauge,
  HelpCircle,
  Image as ImageIcon,
  LayoutList,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Newspaper,
  Package,
  RotateCcw,
  Settings,
  ShieldBan,
  ShoppingBag,
  Star,
  Store,
  Tags,
  Ticket,
  Undo2,
  Users,
  Warehouse,
  Zap,
  X,
} from 'lucide-react'
import FlashToasts from '~/components/flash_toasts'

type Item = { href: string; label: string; icon: ReactNode; exact?: boolean }

const NAV: { title: string; items: Item[] }[] = [
  {
    title: 'Tổng quan',
    items: [{ href: '/admin', label: 'Bảng điều khiển', icon: <Gauge size={18} />, exact: true }],
  },
  {
    title: 'Bán hàng',
    items: [
      { href: '/admin/orders', label: 'Đơn hàng', icon: <ShoppingBag size={18} /> },
      { href: '/admin/returns', label: 'Đổi trả', icon: <Undo2 size={18} /> },
      { href: '/admin/customers', label: 'Khách hàng', icon: <Users size={18} /> },
      { href: '/admin/leads', label: 'Khách tiềm năng', icon: <ClipboardList size={18} /> },
    ],
  },
  {
    title: 'Sản phẩm',
    items: [
      { href: '/admin/products', label: 'Sản phẩm', icon: <Package size={18} /> },
      { href: '/admin/categories', label: 'Danh mục', icon: <LayoutList size={18} /> },
      { href: '/admin/inventory', label: 'Tồn kho', icon: <Warehouse size={18} /> },
    ],
  },
  {
    title: 'Khuyến mãi',
    items: [
      { href: '/admin/coupons', label: 'Mã giảm giá', icon: <Ticket size={18} /> },
      { href: '/admin/flash-sales', label: 'Flash sale', icon: <Zap size={18} /> },
      { href: '/admin/banners', label: 'Banner', icon: <ImageIcon size={18} /> },
    ],
  },
  {
    title: 'Nội dung',
    items: [
      { href: '/admin/reviews', label: 'Đánh giá', icon: <Star size={18} /> },
      { href: '/admin/questions', label: 'Hỏi đáp', icon: <MessageSquare size={18} /> },
      { href: '/admin/pages', label: 'Trang nội dung', icon: <FileText size={18} /> },
      { href: '/admin/posts', label: 'Bài viết', icon: <Newspaper size={18} /> },
      { href: '/admin/faqs', label: 'Câu hỏi thường gặp', icon: <HelpCircle size={18} /> },
      { href: '/admin/certificates', label: 'Chứng nhận', icon: <BadgeCheck size={18} /> },
      { href: '/admin/retailers', label: 'Điểm bán', icon: <Store size={18} /> },
    ],
  },
  {
    title: 'Hệ thống',
    items: [
      { href: '/admin/newsletter', label: 'Newsletter', icon: <Mail size={18} /> },
      { href: '/admin/blocked-phones', label: 'Chặn số điện thoại', icon: <ShieldBan size={18} /> },
      { href: '/admin/staff', label: 'Nhân viên', icon: <Building2 size={18} /> },
      { href: '/admin/audit-logs', label: 'Nhật ký', icon: <RotateCcw size={18} /> },
      { href: '/admin/settings', label: 'Cài đặt', icon: <Settings size={18} /> },
    ],
  },
]

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const { url } = usePage()
  const path = url.split('?')[0]
  return (
    <nav className="space-y-5">
      {NAV.map((group) => (
        <div key={group.title}>
          <p className="mb-1.5 px-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">{group.title}</p>
          {group.items.map((item) => {
            const active = item.exact ? path === item.href : path === item.href || path.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium ${active ? 'bg-primary text-white' : 'text-ink hover:bg-primary-50 hover:text-primary'}`}
              >
                {item.icon} {item.label}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { props } = usePage()
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-mist">
      <aside className="fixed inset-y-0 left-0 hidden w-64 overflow-y-auto border-r border-slate-200 bg-white px-3 py-4 lg:block">
        <Link href="/admin" className="mb-5 flex items-center px-3">
          <img src="/images/logo-enso.png" alt="Enso" className="h-8 w-auto" />
        </Link>
        <NavList />
      </aside>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-white px-3 py-4">
            <button type="button" onClick={() => setOpen(false)} className="absolute top-3 right-3 rounded-full p-2 hover:bg-slate-100" aria-label="Đóng">
              <X size={18} />
            </button>
            <NavList onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4">
          <button type="button" onClick={() => setOpen(true)} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" aria-label="Menu">
            <Menu size={20} />
          </button>
          <Link href="/vi" className="hidden items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-primary sm:flex">
            <Tags size={15} /> Xem cửa hàng
          </Link>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm font-medium text-ink">{props.user?.fullName}</span>
            <button type="button" onClick={() => router.post('/vi/logout')} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-sale" aria-label="Đăng xuất">
              <LogOut size={18} />
            </button>
          </div>
        </header>
        <main className="px-4 py-6 sm:px-6">{children}</main>
      </div>
      <FlashToasts />
    </div>
  )
}
