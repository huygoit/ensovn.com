import '@adonisjs/inertia/types'

import type React from 'react'
import type { Prettify } from '@adonisjs/core/types/common'

type ExtractProps<T> =
  T extends React.FC<infer Props>
    ? Prettify<Omit<Props, 'children'>>
    : T extends React.Component<infer Props>
      ? Prettify<Omit<Props, 'children'>>
      : never

declare module '@adonisjs/inertia/types' {
  export interface InertiaPages {
    'account/addresses': ExtractProps<(typeof import('../../inertia/pages/account/addresses.tsx'))['default']>
    'account/coupons': ExtractProps<(typeof import('../../inertia/pages/account/coupons.tsx'))['default']>
    'account/orders': ExtractProps<(typeof import('../../inertia/pages/account/orders.tsx'))['default']>
    'account/overview': ExtractProps<(typeof import('../../inertia/pages/account/overview.tsx'))['default']>
    'account/profile': ExtractProps<(typeof import('../../inertia/pages/account/profile.tsx'))['default']>
    'account/wishlist': ExtractProps<(typeof import('../../inertia/pages/account/wishlist.tsx'))['default']>
    'admin/audit_logs/index': ExtractProps<(typeof import('../../inertia/pages/admin/audit_logs/index.tsx'))['default']>
    'admin/banners/form': ExtractProps<(typeof import('../../inertia/pages/admin/banners/form.tsx'))['default']>
    'admin/banners/index': ExtractProps<(typeof import('../../inertia/pages/admin/banners/index.tsx'))['default']>
    'admin/blocked_phones/index': ExtractProps<(typeof import('../../inertia/pages/admin/blocked_phones/index.tsx'))['default']>
    'admin/categories/form': ExtractProps<(typeof import('../../inertia/pages/admin/categories/form.tsx'))['default']>
    'admin/categories/index': ExtractProps<(typeof import('../../inertia/pages/admin/categories/index.tsx'))['default']>
    'admin/certificates/form': ExtractProps<(typeof import('../../inertia/pages/admin/certificates/form.tsx'))['default']>
    'admin/certificates/index': ExtractProps<(typeof import('../../inertia/pages/admin/certificates/index.tsx'))['default']>
    'admin/coupons/form': ExtractProps<(typeof import('../../inertia/pages/admin/coupons/form.tsx'))['default']>
    'admin/coupons/index': ExtractProps<(typeof import('../../inertia/pages/admin/coupons/index.tsx'))['default']>
    'admin/customers/index': ExtractProps<(typeof import('../../inertia/pages/admin/customers/index.tsx'))['default']>
    'admin/customers/show': ExtractProps<(typeof import('../../inertia/pages/admin/customers/show.tsx'))['default']>
    'admin/dashboard': ExtractProps<(typeof import('../../inertia/pages/admin/dashboard.tsx'))['default']>
    'admin/faqs/form': ExtractProps<(typeof import('../../inertia/pages/admin/faqs/form.tsx'))['default']>
    'admin/faqs/index': ExtractProps<(typeof import('../../inertia/pages/admin/faqs/index.tsx'))['default']>
    'admin/flash_sales/form': ExtractProps<(typeof import('../../inertia/pages/admin/flash_sales/form.tsx'))['default']>
    'admin/flash_sales/index': ExtractProps<(typeof import('../../inertia/pages/admin/flash_sales/index.tsx'))['default']>
    'admin/inventory/index': ExtractProps<(typeof import('../../inertia/pages/admin/inventory/index.tsx'))['default']>
    'admin/leads/index': ExtractProps<(typeof import('../../inertia/pages/admin/leads/index.tsx'))['default']>
    'admin/newsletter/index': ExtractProps<(typeof import('../../inertia/pages/admin/newsletter/index.tsx'))['default']>
    'admin/orders/index': ExtractProps<(typeof import('../../inertia/pages/admin/orders/index.tsx'))['default']>
    'admin/orders/print': ExtractProps<(typeof import('../../inertia/pages/admin/orders/print.tsx'))['default']>
    'admin/orders/show': ExtractProps<(typeof import('../../inertia/pages/admin/orders/show.tsx'))['default']>
    'admin/pages/form': ExtractProps<(typeof import('../../inertia/pages/admin/pages/form.tsx'))['default']>
    'admin/pages/index': ExtractProps<(typeof import('../../inertia/pages/admin/pages/index.tsx'))['default']>
    'admin/posts/form': ExtractProps<(typeof import('../../inertia/pages/admin/posts/form.tsx'))['default']>
    'admin/posts/index': ExtractProps<(typeof import('../../inertia/pages/admin/posts/index.tsx'))['default']>
    'admin/products/form': ExtractProps<(typeof import('../../inertia/pages/admin/products/form.tsx'))['default']>
    'admin/products/index': ExtractProps<(typeof import('../../inertia/pages/admin/products/index.tsx'))['default']>
    'admin/questions/index': ExtractProps<(typeof import('../../inertia/pages/admin/questions/index.tsx'))['default']>
    'admin/retailers/form': ExtractProps<(typeof import('../../inertia/pages/admin/retailers/form.tsx'))['default']>
    'admin/retailers/index': ExtractProps<(typeof import('../../inertia/pages/admin/retailers/index.tsx'))['default']>
    'admin/returns/index': ExtractProps<(typeof import('../../inertia/pages/admin/returns/index.tsx'))['default']>
    'admin/reviews/index': ExtractProps<(typeof import('../../inertia/pages/admin/reviews/index.tsx'))['default']>
    'admin/settings/edit': ExtractProps<(typeof import('../../inertia/pages/admin/settings/edit.tsx'))['default']>
    'admin/staff/index': ExtractProps<(typeof import('../../inertia/pages/admin/staff/index.tsx'))['default']>
    'admin/staff/two_factor': ExtractProps<(typeof import('../../inertia/pages/admin/staff/two_factor.tsx'))['default']>
    'auth/forgot_password': ExtractProps<(typeof import('../../inertia/pages/auth/forgot_password.tsx'))['default']>
    'auth/login': ExtractProps<(typeof import('../../inertia/pages/auth/login.tsx'))['default']>
    'auth/reset_password': ExtractProps<(typeof import('../../inertia/pages/auth/reset_password.tsx'))['default']>
    'auth/signup': ExtractProps<(typeof import('../../inertia/pages/auth/signup.tsx'))['default']>
    'auth/two_factor': ExtractProps<(typeof import('../../inertia/pages/auth/two_factor.tsx'))['default']>
    'cart': ExtractProps<(typeof import('../../inertia/pages/cart.tsx'))['default']>
    'checkout': ExtractProps<(typeof import('../../inertia/pages/checkout.tsx'))['default']>
    'content/blog': ExtractProps<(typeof import('../../inertia/pages/content/blog.tsx'))['default']>
    'content/business': ExtractProps<(typeof import('../../inertia/pages/content/business.tsx'))['default']>
    'content/dealer': ExtractProps<(typeof import('../../inertia/pages/content/dealer.tsx'))['default']>
    'content/faq': ExtractProps<(typeof import('../../inertia/pages/content/faq.tsx'))['default']>
    'content/guide': ExtractProps<(typeof import('../../inertia/pages/content/guide.tsx'))['default']>
    'content/guides': ExtractProps<(typeof import('../../inertia/pages/content/guides.tsx'))['default']>
    'content/page': ExtractProps<(typeof import('../../inertia/pages/content/page.tsx'))['default']>
    'content/post': ExtractProps<(typeof import('../../inertia/pages/content/post.tsx'))['default']>
    'content/proof': ExtractProps<(typeof import('../../inertia/pages/content/proof.tsx'))['default']>
    'content/where_to_buy': ExtractProps<(typeof import('../../inertia/pages/content/where_to_buy.tsx'))['default']>
    'errors/not_found': ExtractProps<(typeof import('../../inertia/pages/errors/not_found.tsx'))['default']>
    'errors/server_error': ExtractProps<(typeof import('../../inertia/pages/errors/server_error.tsx'))['default']>
    'home': ExtractProps<(typeof import('../../inertia/pages/home.tsx'))['default']>
    'orders/show': ExtractProps<(typeof import('../../inertia/pages/orders/show.tsx'))['default']>
    'orders/thank_you': ExtractProps<(typeof import('../../inertia/pages/orders/thank_you.tsx'))['default']>
    'orders/track': ExtractProps<(typeof import('../../inertia/pages/orders/track.tsx'))['default']>
    'products/index': ExtractProps<(typeof import('../../inertia/pages/products/index.tsx'))['default']>
    'products/show': ExtractProps<(typeof import('../../inertia/pages/products/show.tsx'))['default']>
  }
}
