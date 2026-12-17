import { type Data } from '@generated/data'
import { type PropsWithChildren } from 'react'
import { type JSONDataTypes } from '@adonisjs/core/types/transformers'

export type InertiaProps<T extends JSONDataTypes = {}> = PropsWithChildren<Data.SharedProps & T>

export type FlashPrice = {
  flashSaleItemId: number
  salePrice: number
  quantityLimit: number
  soldCount: number
  perOrderLimit: number
  endsAt: string
}

export type ProductCardData = {
  id: number
  type: string
  slug: string
  name: string
  shortDescription: string
  category: string | null
  icon: string
  image: string | null
  hoverImage: string | null
  variantId: number | null
  variantCount: number
  price: number
  compareAtPrice: number | null
  flash: FlashPrice | null
  ratingAvg: number
  ratingCount: number
  soldCount: number
  inStock: boolean
}

export type CartSummaryData = NonNullable<Data.SharedProps['cartDrawer']>

/**
 * Bridge the shared props and flash data inferred from the Inertia
 * middleware into the Inertia client, so `usePage().props`, `usePage().flash`,
 * and layout callbacks are typed globally without passing a generic at each
 * call site.
 */
declare module '@inertiajs/core' {
  interface InertiaConfig {
    sharedPageProps: Data.SharedProps
    flashDataType: Data.FlashMessages
  }
}
