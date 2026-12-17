import { usePage } from '@inertiajs/react'
import { Globe } from 'lucide-react'

/**
 * Đổi ngôn ngữ bằng cách thay tiền tố /vi hoặc /en. Slug sản phẩm khác nhau giữa
 * hai ngôn ngữ nên trang chi tiết dùng link thay thế do server cung cấp nếu có.
 */
export default function LocaleSwitcher({ className = '' }: { className?: string }) {
  const { url, props } = usePage()
  const alternates = (props as { alternates?: Record<string, string> }).alternates
  const next = props.locale === 'vi' ? 'en' : 'vi'
  const href = alternates?.[next] ?? url.replace(/^\/(vi|en)(?=\/|$|\?)/, `/${next}`)

  return (
    <a href={href} hrefLang={next} className={`inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase ${className}`}>
      <Globe size={15} />
      {next === 'en' ? 'EN' : 'VI'}
    </a>
  )
}
