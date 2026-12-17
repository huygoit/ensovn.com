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
