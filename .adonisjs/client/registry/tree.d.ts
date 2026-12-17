/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  drive: {
    fs: {
      serve: typeof routes['drive.fs.serve']
    }
  }
  seo: {
    sitemap: typeof routes['seo.sitemap']
    robots: typeof routes['seo.robots']
  }
  payments: {
    vnpayReturn: typeof routes['payments.vnpay_return']
    vnpayIpn: typeof routes['payments.vnpay_ipn']
  }
  auth: {
    googleRedirect: typeof routes['auth.google_redirect']
    googleCallback: typeof routes['auth.google_callback']
    login: typeof routes['auth.login']
    signup: typeof routes['auth.signup']
    showForgot: typeof routes['auth.show_forgot']
    forgot: typeof routes['auth.forgot']
    showReset: typeof routes['auth.show_reset']
    reset: typeof routes['auth.reset']
    verifyEmail: typeof routes['auth.verify_email']
    resendVerification: typeof routes['auth.resend_verification']
    showTwoFactor: typeof routes['auth.show_two_factor']
    verifyTwoFactor: typeof routes['auth.verify_two_factor']
  }
  checkout: typeof routes['checkout'] & {
    wards: typeof routes['checkout.wards']
    store: typeof routes['checkout.store']
  }
  home: typeof routes['home']
  products: {
    index: typeof routes['products.index']
    show: typeof routes['products.show']
    suggest: typeof routes['products.suggest']
  }
  cart: typeof routes['cart'] & {
    addItem: typeof routes['cart.add_item']
    updateItem: typeof routes['cart.update_item']
    removeItem: typeof routes['cart.remove_item']
    applyCoupon: typeof routes['cart.apply_coupon']
    removeCoupon: typeof routes['cart.remove_coupon']
  }
  orders: {
    track: typeof routes['orders.track']
    lookup: typeof routes['orders.lookup']
    show: typeof routes['orders.show']
    thankYou: typeof routes['orders.thank_you']
    cancel: typeof routes['orders.cancel']
    pay: typeof routes['orders.pay']
    reorder: typeof routes['orders.reorder']
    requestReturn: typeof routes['orders.request_return']
  }
  engagement: {
    storeReview: typeof routes['engagement.store_review']
    storeQuestion: typeof routes['engagement.store_question']
    notifyStock: typeof routes['engagement.notify_stock']
    toggleWishlist: typeof routes['engagement.toggle_wishlist']
    subscribe: typeof routes['engagement.subscribe']
    storeLead: typeof routes['engagement.store_lead']
  }
  pages: {
    show: typeof routes['pages.show']
  }
  blog: typeof routes['blog'] & {
    show: typeof routes['blog.show']
  }
  faq: typeof routes['faq']
  guides: typeof routes['guides']
  guide: typeof routes['guide']
  proof: typeof routes['proof']
  whereToBuy: typeof routes['whereToBuy']
  dealer: typeof routes['dealer']
  business: typeof routes['business']
  login: typeof routes['login']
  signup: typeof routes['signup']
  logout: typeof routes['logout']
  account: typeof routes['account'] & {
    orders: typeof routes['account.orders']
    addresses: typeof routes['account.addresses']
    saveAddress: typeof routes['account.save_address']
    updateAddress: typeof routes['account.update_address']
    deleteAddress: typeof routes['account.delete_address']
    wishlist: typeof routes['account.wishlist']
    coupons: typeof routes['account.coupons']
    profile: typeof routes['account.profile']
    updateProfile: typeof routes['account.update_profile']
    changePassword: typeof routes['account.change_password']
    destroy: typeof routes['account.destroy']
  }
}
