import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'drive.fs.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'seo.sitemap': { paramsTuple?: []; params?: {} }
    'seo.robots': { paramsTuple?: []; params?: {} }
    'payments.vnpay_return': { paramsTuple?: []; params?: {} }
    'payments.vnpay_ipn': { paramsTuple?: []; params?: {} }
    'auth.google_redirect': { paramsTuple?: []; params?: {} }
    'auth.google_callback': { paramsTuple?: []; params?: {} }
    'checkout.wards': { paramsTuple: [ParamValue]; params: {'province': ParamValue} }
    'home': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'products.index': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'products.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'products.suggest': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'cart': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'cart.add_item': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'cart.update_item': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'cart.remove_item': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'cart.apply_coupon': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'cart.remove_coupon': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'checkout': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'checkout.store': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'orders.track': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'orders.lookup': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'orders.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'orders.thank_you': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'orders.cancel': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'orders.pay': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'orders.reorder': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'orders.request_return': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'engagement.store_review': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'engagement.store_question': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'engagement.notify_stock': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'engagement.toggle_wishlist': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'engagement.subscribe': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'engagement.store_lead': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'pages.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'blog': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'blog.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'faq': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'guides': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'guide': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'proof': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'whereToBuy': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'dealer': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'business': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'login': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.login': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'signup': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.signup': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.show_forgot': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.forgot': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.show_reset': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'token': ParamValue} }
    'auth.reset': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.verify_email': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'token': ParamValue} }
    'logout': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.resend_verification': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.show_two_factor': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.verify_two_factor': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.orders': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.addresses': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.save_address': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.update_address': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'account.delete_address': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'account.wishlist': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.coupons': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.profile': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.update_profile': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.change_password': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.destroy': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
  }
  GET: {
    'drive.fs.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'seo.sitemap': { paramsTuple?: []; params?: {} }
    'seo.robots': { paramsTuple?: []; params?: {} }
    'payments.vnpay_return': { paramsTuple?: []; params?: {} }
    'payments.vnpay_ipn': { paramsTuple?: []; params?: {} }
    'auth.google_redirect': { paramsTuple?: []; params?: {} }
    'auth.google_callback': { paramsTuple?: []; params?: {} }
    'checkout.wards': { paramsTuple: [ParamValue]; params: {'province': ParamValue} }
    'home': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'products.index': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'products.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'products.suggest': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'cart': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'checkout': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'orders.track': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'orders.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'orders.thank_you': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'pages.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'blog': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'blog.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'faq': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'guides': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'guide': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'proof': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'whereToBuy': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'dealer': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'business': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'login': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'signup': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.show_forgot': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.show_reset': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'token': ParamValue} }
    'auth.verify_email': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'token': ParamValue} }
    'auth.show_two_factor': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.orders': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.addresses': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.wishlist': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.coupons': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.profile': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
  }
  HEAD: {
    'drive.fs.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'seo.sitemap': { paramsTuple?: []; params?: {} }
    'seo.robots': { paramsTuple?: []; params?: {} }
    'payments.vnpay_return': { paramsTuple?: []; params?: {} }
    'payments.vnpay_ipn': { paramsTuple?: []; params?: {} }
    'auth.google_redirect': { paramsTuple?: []; params?: {} }
    'auth.google_callback': { paramsTuple?: []; params?: {} }
    'checkout.wards': { paramsTuple: [ParamValue]; params: {'province': ParamValue} }
    'home': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'products.index': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'products.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'products.suggest': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'cart': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'checkout': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'orders.track': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'orders.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'orders.thank_you': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'pages.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'blog': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'blog.show': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'faq': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'guides': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'guide': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'slug': ParamValue} }
    'proof': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'whereToBuy': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'dealer': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'business': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'login': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'signup': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.show_forgot': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.show_reset': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'token': ParamValue} }
    'auth.verify_email': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'token': ParamValue} }
    'auth.show_two_factor': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.orders': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.addresses': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.wishlist': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.coupons': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.profile': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
  }
  POST: {
    'cart.add_item': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'cart.apply_coupon': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'checkout.store': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'orders.lookup': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'orders.cancel': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'orders.pay': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'orders.reorder': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'orders.request_return': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'code': ParamValue} }
    'engagement.store_review': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'engagement.store_question': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'engagement.notify_stock': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'engagement.toggle_wishlist': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'engagement.subscribe': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'engagement.store_lead': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.login': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.signup': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.forgot': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.reset': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'logout': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.resend_verification': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.verify_two_factor': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.save_address': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
  }
  PATCH: {
    'cart.update_item': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
  }
  DELETE: {
    'cart.remove_item': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'cart.remove_coupon': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.delete_address': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'account.destroy': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
  }
  PUT: {
    'account.update_address': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'account.update_profile': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.change_password': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}