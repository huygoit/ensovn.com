import { Link } from '@inertiajs/react'
import { Heart } from 'lucide-react'
import AccountLayout from '~/layouts/account'
import { ProductGrid } from '~/components/product_card'
import { EmptyState } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import type { ProductCardData } from '~/types'

export default function Wishlist({ products }: { products: ProductCardData[] }) {
  const { t, path } = useI18n()
  return (
    <AccountLayout title={t('account.wishlist')}>
      {products.length ? (
        <ProductGrid products={products} columns="md:grid-cols-3" />
      ) : (
        <div className="card">
          <EmptyState
            icon={<Heart size={34} />}
            title={t('account.noWishlist')}
            action={
              <Link href={path('/products')} className="btn-primary">
                {t('cart.continue')}
              </Link>
            }
          />
        </div>
      )}
    </AccountLayout>
  )
}
