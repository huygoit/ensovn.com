import router from '@adonisjs/core/services/router'
import i18nManager from '@adonisjs/i18n/services/main'
import { middleware } from '#start/kernel'
import { authThrottle, formThrottle } from '#start/limiter'

const HomeController = () => import('#controllers/store/home_controller')
const ProductsController = () => import('#controllers/store/products_controller')
const CartController = () => import('#controllers/store/cart_controller')
const CheckoutController = () => import('#controllers/store/checkout_controller')
const OrdersController = () => import('#controllers/store/orders_controller')
const PaymentsController = () => import('#controllers/store/payments_controller')
const EngagementController = () => import('#controllers/store/engagement_controller')
const ContentController = () => import('#controllers/store/content_controller')
const AuthController = () => import('#controllers/auth_controller')
const AccountController = () => import('#controllers/account_controller')
const SeoController = () => import('#controllers/seo_controller')

/**
 * Trang gốc chuyển về ngôn ngữ phù hợp với trình duyệt
 */
router.get('/', ({ request, response }) => {
  const locale = i18nManager.getSupportedLocaleFor(request.languages()) ?? i18nManager.defaultLocale
  return response.redirect(`/${locale}`)
})

router.get('/sitemap.xml', [SeoController, 'sitemap'])
router.get('/robots.txt', [SeoController, 'robots'])

// Thanh toán VNPay: không có tiền tố ngôn ngữ vì URL đã đăng ký với cổng
router.get('/payment/vnpay/return', [PaymentsController, 'vnpayReturn'])
router.get('/payment/vnpay/ipn', [PaymentsController, 'vnpayIpn'])

router.get('/oauth/google', [AuthController, 'googleRedirect'])
router.get('/oauth/google/callback', [AuthController, 'googleCallback'])
router.get('/api/locations/:province/wards', [CheckoutController, 'wards']).where('province', router.matchers.number())

router
  .group(() => {
    router.get('/', [HomeController, 'index']).as('home')

    router.get('/products', [ProductsController, 'index']).as('products.index')
    router.get('/products/:slug', [ProductsController, 'show']).as('products.show')
    router.get('/search/suggest', [ProductsController, 'suggest'])

    router.get('/cart', [CartController, 'show']).as('cart')
    router.post('/cart/items', [CartController, 'addItem'])
    router.patch('/cart/items/:id', [CartController, 'updateItem'])
    router.delete('/cart/items/:id', [CartController, 'removeItem'])
    router.post('/cart/coupon', [CartController, 'applyCoupon']).use(formThrottle)
    router.delete('/cart/coupon', [CartController, 'removeCoupon'])

    router.get('/checkout', [CheckoutController, 'show']).as('checkout')
    router.post('/checkout', [CheckoutController, 'store']).use(formThrottle)

    router.get('/track-order', [OrdersController, 'track']).as('orders.track')
    router.post('/track-order', [OrdersController, 'lookup']).use(authThrottle)
    router.get('/orders/:code', [OrdersController, 'show']).as('orders.show')
    router.get('/orders/:code/thank-you', [OrdersController, 'thankYou'])
    router.post('/orders/:code/cancel', [OrdersController, 'cancel'])
    router.post('/orders/:code/pay', [OrdersController, 'pay'])
    router.post('/orders/:code/reorder', [OrdersController, 'reorder'])
    router.post('/orders/:code/return', [OrdersController, 'requestReturn']).use(formThrottle)

    router.post('/products/:id/reviews', [EngagementController, 'storeReview']).use([middleware.auth(), formThrottle])
    router.post('/products/:id/questions', [EngagementController, 'storeQuestion']).use(formThrottle)
    router.post('/stock-notifications', [EngagementController, 'notifyStock']).use(formThrottle)
    router.post('/wishlist/:id', [EngagementController, 'toggleWishlist']).use(middleware.auth())
    router.post('/newsletter', [EngagementController, 'subscribe']).use(formThrottle)
    router.post('/leads', [EngagementController, 'storeLead']).use(formThrottle)

    router.get('/pages/:slug', [ContentController, 'page']).as('pages.show')
    router.get('/blog', [ContentController, 'blog']).as('blog')
    router.get('/blog/:slug', [ContentController, 'post']).as('blog.show')
    router.get('/faq', [ContentController, 'faq']).as('faq')
    router.get('/guide', [ContentController, 'guides']).as('guides')
    router.get('/guide/:slug', [ContentController, 'guide']).as('guide')
    router.get('/proof', [ContentController, 'proof']).as('proof')
    router.get('/where-to-buy', [ContentController, 'whereToBuy']).as('whereToBuy')
    router.get('/dealer', [ContentController, 'dealer']).as('dealer')
    router.get('/business', [ContentController, 'business']).as('business')

    router
      .group(() => {
        router.get('/login', [AuthController, 'showLogin']).as('login')
        router.post('/login', [AuthController, 'login']).use(authThrottle)
        router.get('/signup', [AuthController, 'showSignup']).as('signup')
        router.post('/signup', [AuthController, 'signup']).use(authThrottle)
        router.get('/forgot-password', [AuthController, 'showForgot'])
        router.post('/forgot-password', [AuthController, 'forgot']).use(authThrottle)
        router.get('/reset-password/:token', [AuthController, 'showReset'])
      })
      .use(middleware.guest())
    router.post('/reset-password', [AuthController, 'reset']).use(authThrottle)
    router.get('/verify-email/:token', [AuthController, 'verifyEmail'])

    router
      .group(() => {
        router.post('/logout', [AuthController, 'logout']).as('logout')
        router.post('/verify-email/resend', [AuthController, 'resendVerification']).use(authThrottle)
        router.get('/login/2fa', [AuthController, 'showTwoFactor'])
        router.post('/login/2fa', [AuthController, 'verifyTwoFactor']).use(authThrottle)

        router.get('/account', [AccountController, 'overview']).as('account')
        router.get('/account/orders', [AccountController, 'orders'])
        router.get('/account/addresses', [AccountController, 'addresses'])
        router.post('/account/addresses', [AccountController, 'saveAddress'])
        router.put('/account/addresses/:id', [AccountController, 'saveAddress']).as('account.update_address')
        router.delete('/account/addresses/:id', [AccountController, 'deleteAddress'])
        router.get('/account/wishlist', [AccountController, 'wishlist'])
        router.get('/account/coupons', [AccountController, 'coupons'])
        router.get('/account/profile', [AccountController, 'profile'])
        router.put('/account/profile', [AccountController, 'updateProfile'])
        router.put('/account/password', [AccountController, 'changePassword']).use(authThrottle)
        router.delete('/account', [AccountController, 'destroy']).use(authThrottle)
      })
      .use(middleware.auth())
  })
  .prefix('/:locale')
  .where('locale', /^(vi|en)$/)

import './routes_admin.js'
