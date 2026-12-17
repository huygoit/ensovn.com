/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'drive.fs.serve': {
    methods: ["GET","HEAD"],
    pattern: '/uploads/*',
    tokens: [[0,"uploads"],[2,"*"]],
    types: placeholder as Registry['drive.fs.serve']['types'],
  },
  'seo.sitemap': {
    methods: ["GET","HEAD"],
    pattern: '/sitemap.xml',
    tokens: [[0,"sitemap.xml"]],
    types: placeholder as Registry['seo.sitemap']['types'],
  },
  'seo.robots': {
    methods: ["GET","HEAD"],
    pattern: '/robots.txt',
    tokens: [[0,"robots.txt"]],
    types: placeholder as Registry['seo.robots']['types'],
  },
  'payments.vnpay_return': {
    methods: ["GET","HEAD"],
    pattern: '/payment/vnpay/return',
    tokens: [[0,"payment"],[0,"vnpay"],[0,"return"]],
    types: placeholder as Registry['payments.vnpay_return']['types'],
  },
  'payments.vnpay_ipn': {
    methods: ["GET","HEAD"],
    pattern: '/payment/vnpay/ipn',
    tokens: [[0,"payment"],[0,"vnpay"],[0,"ipn"]],
    types: placeholder as Registry['payments.vnpay_ipn']['types'],
  },
  'auth.google_redirect': {
    methods: ["GET","HEAD"],
    pattern: '/oauth/google',
    tokens: [[0,"oauth"],[0,"google"]],
    types: placeholder as Registry['auth.google_redirect']['types'],
  },
  'auth.google_callback': {
    methods: ["GET","HEAD"],
    pattern: '/oauth/google/callback',
    tokens: [[0,"oauth"],[0,"google"],[0,"callback"]],
    types: placeholder as Registry['auth.google_callback']['types'],
  },
  'checkout.wards': {
    methods: ["GET","HEAD"],
    pattern: '/api/locations/:province/wards',
    tokens: [[0,"api"],[0,"locations"],[1,"province"],[0,"wards"]],
    types: placeholder as Registry['checkout.wards']['types'],
  },
  'home': {
    methods: ["GET","HEAD"],
    pattern: '/:locale',
    tokens: [[1,"locale"]],
    types: placeholder as Registry['home']['types'],
  },
  'products.index': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/products',
    tokens: [[1,"locale"],[0,"products"]],
    types: placeholder as Registry['products.index']['types'],
  },
  'products.show': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/products/:slug',
    tokens: [[1,"locale"],[0,"products"],[1,"slug"]],
    types: placeholder as Registry['products.show']['types'],
  },
  'products.suggest': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/search/suggest',
    tokens: [[1,"locale"],[0,"search"],[0,"suggest"]],
    types: placeholder as Registry['products.suggest']['types'],
  },
  'cart': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/cart',
    tokens: [[1,"locale"],[0,"cart"]],
    types: placeholder as Registry['cart']['types'],
  },
  'cart.add_item': {
    methods: ["POST"],
    pattern: '/:locale/cart/items',
    tokens: [[1,"locale"],[0,"cart"],[0,"items"]],
    types: placeholder as Registry['cart.add_item']['types'],
  },
  'cart.update_item': {
    methods: ["PATCH"],
    pattern: '/:locale/cart/items/:id',
    tokens: [[1,"locale"],[0,"cart"],[0,"items"],[1,"id"]],
    types: placeholder as Registry['cart.update_item']['types'],
  },
  'cart.remove_item': {
    methods: ["DELETE"],
    pattern: '/:locale/cart/items/:id',
    tokens: [[1,"locale"],[0,"cart"],[0,"items"],[1,"id"]],
    types: placeholder as Registry['cart.remove_item']['types'],
  },
  'cart.apply_coupon': {
    methods: ["POST"],
    pattern: '/:locale/cart/coupon',
    tokens: [[1,"locale"],[0,"cart"],[0,"coupon"]],
    types: placeholder as Registry['cart.apply_coupon']['types'],
  },
  'cart.remove_coupon': {
    methods: ["DELETE"],
    pattern: '/:locale/cart/coupon',
    tokens: [[1,"locale"],[0,"cart"],[0,"coupon"]],
    types: placeholder as Registry['cart.remove_coupon']['types'],
  },
  'checkout': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/checkout',
    tokens: [[1,"locale"],[0,"checkout"]],
    types: placeholder as Registry['checkout']['types'],
  },
  'checkout.store': {
    methods: ["POST"],
    pattern: '/:locale/checkout',
    tokens: [[1,"locale"],[0,"checkout"]],
    types: placeholder as Registry['checkout.store']['types'],
  },
  'orders.track': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/track-order',
    tokens: [[1,"locale"],[0,"track-order"]],
    types: placeholder as Registry['orders.track']['types'],
  },
  'orders.lookup': {
    methods: ["POST"],
    pattern: '/:locale/track-order',
    tokens: [[1,"locale"],[0,"track-order"]],
    types: placeholder as Registry['orders.lookup']['types'],
  },
  'orders.show': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/orders/:code',
    tokens: [[1,"locale"],[0,"orders"],[1,"code"]],
    types: placeholder as Registry['orders.show']['types'],
  },
  'orders.thank_you': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/orders/:code/thank-you',
    tokens: [[1,"locale"],[0,"orders"],[1,"code"],[0,"thank-you"]],
    types: placeholder as Registry['orders.thank_you']['types'],
  },
  'orders.cancel': {
    methods: ["POST"],
    pattern: '/:locale/orders/:code/cancel',
    tokens: [[1,"locale"],[0,"orders"],[1,"code"],[0,"cancel"]],
    types: placeholder as Registry['orders.cancel']['types'],
  },
  'orders.pay': {
    methods: ["POST"],
    pattern: '/:locale/orders/:code/pay',
    tokens: [[1,"locale"],[0,"orders"],[1,"code"],[0,"pay"]],
    types: placeholder as Registry['orders.pay']['types'],
  },
  'orders.reorder': {
    methods: ["POST"],
    pattern: '/:locale/orders/:code/reorder',
    tokens: [[1,"locale"],[0,"orders"],[1,"code"],[0,"reorder"]],
    types: placeholder as Registry['orders.reorder']['types'],
  },
  'orders.request_return': {
    methods: ["POST"],
    pattern: '/:locale/orders/:code/return',
    tokens: [[1,"locale"],[0,"orders"],[1,"code"],[0,"return"]],
    types: placeholder as Registry['orders.request_return']['types'],
  },
  'engagement.store_review': {
    methods: ["POST"],
    pattern: '/:locale/products/:id/reviews',
    tokens: [[1,"locale"],[0,"products"],[1,"id"],[0,"reviews"]],
    types: placeholder as Registry['engagement.store_review']['types'],
  },
  'engagement.store_question': {
    methods: ["POST"],
    pattern: '/:locale/products/:id/questions',
    tokens: [[1,"locale"],[0,"products"],[1,"id"],[0,"questions"]],
    types: placeholder as Registry['engagement.store_question']['types'],
  },
  'engagement.notify_stock': {
    methods: ["POST"],
    pattern: '/:locale/stock-notifications',
    tokens: [[1,"locale"],[0,"stock-notifications"]],
    types: placeholder as Registry['engagement.notify_stock']['types'],
  },
  'engagement.toggle_wishlist': {
    methods: ["POST"],
    pattern: '/:locale/wishlist/:id',
    tokens: [[1,"locale"],[0,"wishlist"],[1,"id"]],
    types: placeholder as Registry['engagement.toggle_wishlist']['types'],
  },
  'engagement.subscribe': {
    methods: ["POST"],
    pattern: '/:locale/newsletter',
    tokens: [[1,"locale"],[0,"newsletter"]],
    types: placeholder as Registry['engagement.subscribe']['types'],
  },
  'engagement.store_lead': {
    methods: ["POST"],
    pattern: '/:locale/leads',
    tokens: [[1,"locale"],[0,"leads"]],
    types: placeholder as Registry['engagement.store_lead']['types'],
  },
  'pages.show': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/pages/:slug',
    tokens: [[1,"locale"],[0,"pages"],[1,"slug"]],
    types: placeholder as Registry['pages.show']['types'],
  },
  'blog': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/blog',
    tokens: [[1,"locale"],[0,"blog"]],
    types: placeholder as Registry['blog']['types'],
  },
  'blog.show': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/blog/:slug',
    tokens: [[1,"locale"],[0,"blog"],[1,"slug"]],
    types: placeholder as Registry['blog.show']['types'],
  },
  'faq': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/faq',
    tokens: [[1,"locale"],[0,"faq"]],
    types: placeholder as Registry['faq']['types'],
  },
  'guides': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/guide',
    tokens: [[1,"locale"],[0,"guide"]],
    types: placeholder as Registry['guides']['types'],
  },
  'guide': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/guide/:slug',
    tokens: [[1,"locale"],[0,"guide"],[1,"slug"]],
    types: placeholder as Registry['guide']['types'],
  },
  'proof': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/proof',
    tokens: [[1,"locale"],[0,"proof"]],
    types: placeholder as Registry['proof']['types'],
  },
  'whereToBuy': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/where-to-buy',
    tokens: [[1,"locale"],[0,"where-to-buy"]],
    types: placeholder as Registry['whereToBuy']['types'],
  },
  'dealer': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/dealer',
    tokens: [[1,"locale"],[0,"dealer"]],
    types: placeholder as Registry['dealer']['types'],
  },
  'business': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/business',
    tokens: [[1,"locale"],[0,"business"]],
    types: placeholder as Registry['business']['types'],
  },
  'login': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/login',
    tokens: [[1,"locale"],[0,"login"]],
    types: placeholder as Registry['login']['types'],
  },
  'auth.login': {
    methods: ["POST"],
    pattern: '/:locale/login',
    tokens: [[1,"locale"],[0,"login"]],
    types: placeholder as Registry['auth.login']['types'],
  },
  'signup': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/signup',
    tokens: [[1,"locale"],[0,"signup"]],
    types: placeholder as Registry['signup']['types'],
  },
  'auth.signup': {
    methods: ["POST"],
    pattern: '/:locale/signup',
    tokens: [[1,"locale"],[0,"signup"]],
    types: placeholder as Registry['auth.signup']['types'],
  },
  'auth.show_forgot': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/forgot-password',
    tokens: [[1,"locale"],[0,"forgot-password"]],
    types: placeholder as Registry['auth.show_forgot']['types'],
  },
  'auth.forgot': {
    methods: ["POST"],
    pattern: '/:locale/forgot-password',
    tokens: [[1,"locale"],[0,"forgot-password"]],
    types: placeholder as Registry['auth.forgot']['types'],
  },
  'auth.show_reset': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/reset-password/:token',
    tokens: [[1,"locale"],[0,"reset-password"],[1,"token"]],
    types: placeholder as Registry['auth.show_reset']['types'],
  },
  'auth.reset': {
    methods: ["POST"],
    pattern: '/:locale/reset-password',
    tokens: [[1,"locale"],[0,"reset-password"]],
    types: placeholder as Registry['auth.reset']['types'],
  },
  'auth.verify_email': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/verify-email/:token',
    tokens: [[1,"locale"],[0,"verify-email"],[1,"token"]],
    types: placeholder as Registry['auth.verify_email']['types'],
  },
  'logout': {
    methods: ["POST"],
    pattern: '/:locale/logout',
    tokens: [[1,"locale"],[0,"logout"]],
    types: placeholder as Registry['logout']['types'],
  },
  'auth.resend_verification': {
    methods: ["POST"],
    pattern: '/:locale/verify-email/resend',
    tokens: [[1,"locale"],[0,"verify-email"],[0,"resend"]],
    types: placeholder as Registry['auth.resend_verification']['types'],
  },
  'auth.show_two_factor': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/login/2fa',
    tokens: [[1,"locale"],[0,"login"],[0,"2fa"]],
    types: placeholder as Registry['auth.show_two_factor']['types'],
  },
  'auth.verify_two_factor': {
    methods: ["POST"],
    pattern: '/:locale/login/2fa',
    tokens: [[1,"locale"],[0,"login"],[0,"2fa"]],
    types: placeholder as Registry['auth.verify_two_factor']['types'],
  },
  'account': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/account',
    tokens: [[1,"locale"],[0,"account"]],
    types: placeholder as Registry['account']['types'],
  },
  'account.orders': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/account/orders',
    tokens: [[1,"locale"],[0,"account"],[0,"orders"]],
    types: placeholder as Registry['account.orders']['types'],
  },
  'account.addresses': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/account/addresses',
    tokens: [[1,"locale"],[0,"account"],[0,"addresses"]],
    types: placeholder as Registry['account.addresses']['types'],
  },
  'account.save_address': {
    methods: ["POST"],
    pattern: '/:locale/account/addresses',
    tokens: [[1,"locale"],[0,"account"],[0,"addresses"]],
    types: placeholder as Registry['account.save_address']['types'],
  },
  'account.update_address': {
    methods: ["PUT"],
    pattern: '/:locale/account/addresses/:id',
    tokens: [[1,"locale"],[0,"account"],[0,"addresses"],[1,"id"]],
    types: placeholder as Registry['account.update_address']['types'],
  },
  'account.delete_address': {
    methods: ["DELETE"],
    pattern: '/:locale/account/addresses/:id',
    tokens: [[1,"locale"],[0,"account"],[0,"addresses"],[1,"id"]],
    types: placeholder as Registry['account.delete_address']['types'],
  },
  'account.wishlist': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/account/wishlist',
    tokens: [[1,"locale"],[0,"account"],[0,"wishlist"]],
    types: placeholder as Registry['account.wishlist']['types'],
  },
  'account.coupons': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/account/coupons',
    tokens: [[1,"locale"],[0,"account"],[0,"coupons"]],
    types: placeholder as Registry['account.coupons']['types'],
  },
  'account.profile': {
    methods: ["GET","HEAD"],
    pattern: '/:locale/account/profile',
    tokens: [[1,"locale"],[0,"account"],[0,"profile"]],
    types: placeholder as Registry['account.profile']['types'],
  },
  'account.update_profile': {
    methods: ["PUT"],
    pattern: '/:locale/account/profile',
    tokens: [[1,"locale"],[0,"account"],[0,"profile"]],
    types: placeholder as Registry['account.update_profile']['types'],
  },
  'account.change_password': {
    methods: ["PUT"],
    pattern: '/:locale/account/password',
    tokens: [[1,"locale"],[0,"account"],[0,"password"]],
    types: placeholder as Registry['account.change_password']['types'],
  },
  'account.destroy': {
    methods: ["DELETE"],
    pattern: '/:locale/account',
    tokens: [[1,"locale"],[0,"account"]],
    types: placeholder as Registry['account.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
