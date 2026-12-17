import { Link } from '@inertiajs/react'
import { CalendarClock, RefreshCw, ShoppingBag, Sprout, Sun } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { Breadcrumbs, ProductImage } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import type { ProductCardData } from '~/types'

type Props = { product: ProductCardData; usageHtml: string; dryIntervalDays: number | null; lifetimeDays: number | null; alternates: Record<string, string> }

/**
 * Trang đích của mã QR trên bao bì: ưu tiên đọc nhanh trên điện thoại
 */
export default function Guide({ product, usageHtml, dryIntervalDays, lifetimeDays, alternates }: Props) {
  const { t, path, locale } = useI18n()
  const en = locale === 'en'
  const cards = [
    dryIntervalDays && { icon: Sun, title: en ? `Dry every ${dryIntervalDays} days` : `Làm khô mỗi ${dryIntervalDays} ngày`, text: en ? 'Sun-dry 4-6 hours or oven-dry at 60°C for 1 hour.' : 'Phơi nắng 4-6 giờ hoặc sấy 60°C trong 1 giờ.' },
    lifetimeDays && { icon: RefreshCw, title: en ? `Replace after ~${Math.round(lifetimeDays / 30)} months` : `Thay mới sau ~${Math.round(lifetimeDays / 30)} tháng`, text: en ? 'When drying no longer restores freshness.' : 'Khi làm khô không còn phục hồi khả năng khử mùi.' },
    { icon: Sprout, title: en ? 'Reuse old beads' : 'Tái sử dụng hạt cũ', text: en ? 'Mix used beads into potting soil as fertilizer.' : 'Trộn hạt đã dùng vào đất trồng cây làm phân bón.' },
    { icon: CalendarClock, title: en ? 'Email reminders' : 'Nhắc lịch qua email', text: en ? 'Order on our website to get drying reminders.' : 'Đặt hàng trên website để nhận email nhắc lịch làm khô.' },
  ].filter(Boolean) as { icon: typeof Sun; title: string; text: string }[]

  return (
    <StoreLayout>
      <Seo title={`${t('pages.guideTitle')} - ${product.name}`} description={product.shortDescription} alternates={alternates} />
      <div className="container-page max-w-3xl pb-10">
        <Breadcrumbs items={[{ label: t('common.home'), href: path('/') }, { label: t('pages.guideTitle'), href: path('/guide') }, { label: product.name }]} />
        <div className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-primary-50 to-accent-50 p-5">
          <span className="size-20 shrink-0 overflow-hidden rounded-2xl bg-white sm:size-24">
            <ProductImage src={product.image} alt={product.name} icon={product.icon} />
          </span>
          <div>
            <p className="text-xs font-bold text-accent uppercase">{t('pages.guideTitle')}</p>
            <h1 className="text-xl font-extrabold sm:text-2xl">{product.name}</h1>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {cards.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card flex gap-3 p-4">
              <Icon size={24} className="shrink-0 text-primary" />
              <div>
                <p className="font-bold text-ink">{title}</p>
                <p className="text-sm text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>

        {usageHtml && <div className="prose-enso card mt-6 p-6" dangerouslySetInnerHTML={{ __html: usageHtml }} />}

        <Link href={path(`/products/${product.slug}`)} className="btn-primary btn-lg mt-8 w-full">
          <ShoppingBag size={18} /> {t('product.buyNow')}
        </Link>
      </div>
    </StoreLayout>
  )
}
