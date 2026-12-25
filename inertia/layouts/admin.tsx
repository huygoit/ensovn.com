import { type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { Link, router, usePage } from '@inertiajs/react'
import {
  BadgeCheck,
  Building2,
  ChevronDown,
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
type Group = { title: string; items: Item[] }

const NAV: Group[] = [
  {
    title: 'Tổng quan',
    items: [{ href: '/admin', label: 'Bảng điều khiển', icon: <Gauge size={16} />, exact: true }],
  },
  {
    title: 'Bán hàng',
    items: [
      { href: '/admin/orders', label: 'Đơn hàng', icon: <ShoppingBag size={16} /> },
      { href: '/admin/returns', label: 'Đổi trả', icon: <Undo2 size={16} /> },
      { href: '/admin/customers', label: 'Khách hàng', icon: <Users size={16} /> },
      { href: '/admin/leads', label: 'Khách tiềm năng', icon: <ClipboardList size={16} /> },
    ],
  },
  {
    title: 'Sản phẩm',
    items: [
      { href: '/admin/products', label: 'Sản phẩm', icon: <Package size={16} /> },
      { href: '/admin/categories', label: 'Danh mục', icon: <LayoutList size={16} /> },
      { href: '/admin/inventory', label: 'Tồn kho', icon: <Warehouse size={16} /> },
    ],
  },
  {
    title: 'Khuyến mãi',
    items: [
      { href: '/admin/coupons', label: 'Mã giảm giá', icon: <Ticket size={16} /> },
      { href: '/admin/flash-sales', label: 'Flash sale', icon: <Zap size={16} /> },
      { href: '/admin/banners', label: 'Banner', icon: <ImageIcon size={16} /> },
    ],
  },
  {
    title: 'Nội dung',
    items: [
      { href: '/admin/reviews', label: 'Đánh giá', icon: <Star size={16} /> },
      { href: '/admin/questions', label: 'Hỏi đáp', icon: <MessageSquare size={16} /> },
      { href: '/admin/pages', label: 'Trang nội dung', icon: <FileText size={16} /> },
      { href: '/admin/posts', label: 'Bài viết', icon: <Newspaper size={16} /> },
      { href: '/admin/faqs', label: 'Câu hỏi thường gặp', icon: <HelpCircle size={16} /> },
      { href: '/admin/certificates', label: 'Chứng nhận', icon: <BadgeCheck size={16} /> },
      { href: '/admin/retailers', label: 'Điểm bán', icon: <Store size={16} /> },
    ],
  },
  {
    title: 'Hệ thống',
    items: [
      { href: '/admin/newsletter', label: 'Newsletter', icon: <Mail size={16} /> },
      { href: '/admin/blocked-phones', label: 'Chặn số điện thoại', icon: <ShieldBan size={16} /> },
      { href: '/admin/staff', label: 'Nhân viên', icon: <Building2 size={16} /> },
      { href: '/admin/audit-logs', label: 'Nhật ký', icon: <RotateCcw size={16} /> },
      { href: '/admin/settings', label: 'Cài đặt', icon: <Settings size={16} /> },
    ],
  },
]

function itemActive(path: string, item: Item) {
  return item.exact ? path === item.href : path === item.href || path.startsWith(`${item.href}/`)
}

function groupActive(path: string, items: Item[]) {
  return items.some((item) => itemActive(path, item))
}

const GROUP_ICON: Record<string, ReactNode> = {
  'Bán hàng': <ShoppingBag size={16} />,
  'Sản phẩm': <Package size={16} />,
  'Khuyến mãi': <Ticket size={16} />,
  'Nội dung': <FileText size={16} />,
  'Hệ thống': <Settings size={16} />,
}

/** Nhóm menu dạng dropdown; panel dùng fixed để không bị thanh menu cắt */
function NavGroup({
  group,
  path,
  open,
  onToggle,
  onClose,
}: {
  group: Group
  path: string
  open: boolean
  onToggle: () => void
  onClose: () => void
}) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const active = groupActive(path, group.items)
  const single = group.items.length === 1 ? group.items[0] : null
  const [pos, setPos] = useState({ top: 0, left: 0 })

  useEffect(() => {
    if (!open || !buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    setPos({ top: rect.bottom + 6, left: rect.left })
  }, [open])

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node
      if (buttonRef.current?.contains(target) || menuRef.current?.contains(target)) return
      onClose()
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onClose)
    window.addEventListener('scroll', onClose, true)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onClose)
      window.removeEventListener('scroll', onClose, true)
    }
  }, [open, onClose])

  if (single) {
    return (
      <Link
        href={single.href}
        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium ${active ? 'bg-primary text-white' : 'text-ink hover:bg-primary-50 hover:text-primary'}`}
      >
        {single.icon}
        {group.title}
      </Link>
    )
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={open ? menuId : undefined}
        onClick={onToggle}
        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium ${active || open ? 'bg-primary text-white' : 'text-ink hover:bg-primary-50 hover:text-primary'}`}
      >
        {GROUP_ICON[group.title]}
        {group.title}
        <ChevronDown size={14} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          style={{ top: pos.top, left: pos.left }}
          className="fixed z-[80] min-w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg"
        >
          {group.items.map((item) => (
            <Link
              key={item.href}
              role="menuitem"
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium ${itemActive(path, item) ? 'bg-primary-50 text-primary' : 'text-ink hover:bg-mist'}`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </>
  )
}

function DesktopNav({ path }: { path: string }) {
  const [openTitle, setOpenTitle] = useState<string | null>(null)

  return (
    <nav className="hidden min-w-0 flex-1 items-center gap-0.5 lg:flex">
      {NAV.map((group) => (
        <NavGroup
          key={group.title}
          group={group}
          path={path}
          open={openTitle === group.title}
          onToggle={() => setOpenTitle((current) => (current === group.title ? null : group.title))}
          onClose={() => setOpenTitle(null)}
        />
      ))}
    </nav>
  )
}

function MobileNav({ path, onNavigate }: { path: string; onNavigate: () => void }) {
  return (
    <nav className="space-y-4 px-3 py-4">
      {NAV.map((group) => (
        <div key={group.title}>
          <p className="mb-1.5 px-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">{group.title}</p>
          <div className="space-y-0.5">
            {group.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium ${itemActive(path, item) ? 'bg-primary text-white' : 'text-ink hover:bg-primary-50'}`}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </nav>
  )
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { props, url } = usePage()
  const path = url.split('?')[0]
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-mist">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="flex h-14 items-center gap-3 px-4 sm:px-6">
          <button type="button" onClick={() => setMobileOpen(true)} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" aria-label="Menu">
            <Menu size={20} />
          </button>

          <Link href="/admin" className="shrink-0">
            <img src="/images/logo-enso.png" alt="Enso" className="h-8 w-auto" />
          </Link>

          <DesktopNav path={path} />

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
            <Link href="/vi" className="hidden items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-500 hover:bg-mist hover:text-primary sm:inline-flex">
              <Tags size={15} /> Cửa hàng
            </Link>
            <span className="hidden text-sm font-medium text-ink md:inline">{props.user?.fullName}</span>
            <button type="button" onClick={() => router.post('/vi/logout')} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-sale" aria-label="Đăng xuất">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[min(20rem,88vw)] flex-col bg-white shadow-xl">
            <div className="flex h-14 items-center justify-between border-b border-slate-100 px-4">
              <img src="/images/logo-enso.png" alt="Enso" className="h-7 w-auto" />
              <button type="button" onClick={() => setMobileOpen(false)} className="rounded-full p-2 hover:bg-slate-100" aria-label="Đóng">
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <MobileNav path={path} onNavigate={() => setMobileOpen(false)} />
            </div>
          </aside>
        </div>
      )}

      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6">{children}</main>
      <FlashToasts />
    </div>
  )
}
