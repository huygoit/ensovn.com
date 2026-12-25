/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  drive: {
    fs: {
      serve: typeof routes['drive.fs.serve']
    }
  }
  admin: {
    dashboard: typeof routes['admin.dashboard']
    products: typeof routes['admin.products'] & {
      create: typeof routes['admin.products.create']
      edit: typeof routes['admin.products.edit']
    }
    categories: typeof routes['admin.categories']
    orders: typeof routes['admin.orders'] & {
      show: typeof routes['admin.orders.show']
    }
    customers: typeof routes['admin.customers']
    coupons: typeof routes['admin.coupons']
    flashSales: typeof routes['admin.flash_sales']
    banners: typeof routes['admin.banners']
    reviews: typeof routes['admin.reviews']
    questions: typeof routes['admin.questions']
    pages: typeof routes['admin.pages']
    posts: typeof routes['admin.posts']
    faqs: typeof routes['admin.faqs']
    certificates: typeof routes['admin.certificates']
    retailers: typeof routes['admin.retailers']
    leads: typeof routes['admin.leads']
    newsletter: typeof routes['admin.newsletter']
    returns: typeof routes['admin.returns']
    inventory: typeof routes['admin.inventory']
    blockedPhones: typeof routes['admin.blocked_phones']
    auditLogs: typeof routes['admin.audit_logs']
    settings: typeof routes['admin.settings']
    staff: typeof routes['admin.staff']
  }
  products: {
    store: typeof routes['products.store']
    clone: typeof routes['products.clone']
    update: typeof routes['products.update']
    destroy: typeof routes['products.destroy']
    uploadImage: typeof routes['products.upload_image']
    deleteImage: typeof routes['products.delete_image']
    index: typeof routes['products.index']
    show: typeof routes['products.show']
    suggest: typeof routes['products.suggest']
  }
  categories: {
    create: typeof routes['categories.create']
    store: typeof routes['categories.store']
    edit: typeof routes['categories.edit']
    update: typeof routes['categories.update']
    destroy: typeof routes['categories.destroy']
  }
  orders: {
    export: typeof routes['orders.export']
    bulkStatus: typeof routes['orders.bulk_status']
    print: typeof routes['orders.print']
    updateStatus: typeof routes['orders.update_status']
    updateNote: typeof routes['orders.update_note']
    track: typeof routes['orders.track']
    lookup: typeof routes['orders.lookup']
    show: typeof routes['orders.show']
    thankYou: typeof routes['orders.thank_you']
    cancel: typeof routes['orders.cancel']
    pay: typeof routes['orders.pay']
    reorder: typeof routes['orders.reorder']
    requestReturn: typeof routes['orders.request_return']
  }
  customers: {
    show: typeof routes['customers.show']
    update: typeof routes['customers.update']
  }
  coupons: {
    create: typeof routes['coupons.create']
    store: typeof routes['coupons.store']
    edit: typeof routes['coupons.edit']
    update: typeof routes['coupons.update']
    destroy: typeof routes['coupons.destroy']
  }
  flashSales: {
    create: typeof routes['flash_sales.create']
    store: typeof routes['flash_sales.store']
    edit: typeof routes['flash_sales.edit']
    update: typeof routes['flash_sales.update']
    destroy: typeof routes['flash_sales.destroy']
  }
  banners: {
    create: typeof routes['banners.create']
    store: typeof routes['banners.store']
    edit: typeof routes['banners.edit']
    update: typeof routes['banners.update']
    destroy: typeof routes['banners.destroy']
  }
  reviews: {
    update: typeof routes['reviews.update']
    destroy: typeof routes['reviews.destroy']
  }
  questions: {
    update: typeof routes['questions.update']
    destroy: typeof routes['questions.destroy']
  }
  pages: {
    create: typeof routes['pages.create']
    store: typeof routes['pages.store']
    edit: typeof routes['pages.edit']
    update: typeof routes['pages.update']
    destroy: typeof routes['pages.destroy']
    show: typeof routes['pages.show']
  }
  posts: {
    create: typeof routes['posts.create']
    store: typeof routes['posts.store']
    edit: typeof routes['posts.edit']
    update: typeof routes['posts.update']
    destroy: typeof routes['posts.destroy']
  }
  faqs: {
    create: typeof routes['faqs.create']
    store: typeof routes['faqs.store']
    edit: typeof routes['faqs.edit']
    update: typeof routes['faqs.update']
    destroy: typeof routes['faqs.destroy']
  }
  certificates: {
    create: typeof routes['certificates.create']
    store: typeof routes['certificates.store']
    edit: typeof routes['certificates.edit']
    update: typeof routes['certificates.update']
    destroy: typeof routes['certificates.destroy']
  }
  retailers: {
    create: typeof routes['retailers.create']
    store: typeof routes['retailers.store']
    edit: typeof routes['retailers.edit']
    update: typeof routes['retailers.update']
    destroy: typeof routes['retailers.destroy']
  }
  leads: {
    update: typeof routes['leads.update']
  }
  newsletter: {
    export: typeof routes['newsletter.export']
  }
  returns: {
    update: typeof routes['returns.update']
  }
  inventory: {
    adjust: typeof routes['inventory.adjust']
  }
  blockedPhones: {
    store: typeof routes['blocked_phones.store']
    destroy: typeof routes['blocked_phones.destroy']
  }
  settings: {
    update: typeof routes['settings.update']
  }
  staff: {
    store: typeof routes['staff.store']
    update: typeof routes['staff.update']
    setupTwoFactor: typeof routes['staff.setup_two_factor']
    enableTwoFactor: typeof routes['staff.enable_two_factor']
    disableTwoFactor: typeof routes['staff.disable_two_factor']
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
  cart: typeof routes['cart'] & {
    addItem: typeof routes['cart.add_item']
    updateItem: typeof routes['cart.update_item']
    removeItem: typeof routes['cart.remove_item']
    applyCoupon: typeof routes['cart.apply_coupon']
    removeCoupon: typeof routes['cart.remove_coupon']
  }
  engagement: {
    storeReview: typeof routes['engagement.store_review']
    storeQuestion: typeof routes['engagement.store_question']
    notifyStock: typeof routes['engagement.notify_stock']
    toggleWishlist: typeof routes['engagement.toggle_wishlist']
    subscribe: typeof routes['engagement.subscribe']
    storeLead: typeof routes['engagement.store_lead']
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
