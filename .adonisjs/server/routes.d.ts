import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'drive.fs.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'admin.dashboard': { paramsTuple?: []; params?: {} }
    'admin.products': { paramsTuple?: []; params?: {} }
    'admin.products.create': { paramsTuple?: []; params?: {} }
    'products.store': { paramsTuple?: []; params?: {} }
    'products.clone': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.products.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'products.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'products.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'products.upload_image': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'products.delete_image': { paramsTuple: [ParamValue,ParamValue]; params: {'id': ParamValue,'imageId': ParamValue} }
    'admin.categories': { paramsTuple?: []; params?: {} }
    'categories.create': { paramsTuple?: []; params?: {} }
    'categories.store': { paramsTuple?: []; params?: {} }
    'categories.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.orders': { paramsTuple?: []; params?: {} }
    'orders.export': { paramsTuple?: []; params?: {} }
    'orders.bulk_status': { paramsTuple?: []; params?: {} }
    'admin.orders.show': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'orders.print': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'orders.update_status': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'orders.update_note': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'admin.customers': { paramsTuple?: []; params?: {} }
    'customers.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'customers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.coupons': { paramsTuple?: []; params?: {} }
    'coupons.create': { paramsTuple?: []; params?: {} }
    'coupons.store': { paramsTuple?: []; params?: {} }
    'coupons.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'coupons.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'coupons.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.flash_sales': { paramsTuple?: []; params?: {} }
    'flash_sales.create': { paramsTuple?: []; params?: {} }
    'flash_sales.store': { paramsTuple?: []; params?: {} }
    'flash_sales.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flash_sales.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flash_sales.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.banners': { paramsTuple?: []; params?: {} }
    'banners.create': { paramsTuple?: []; params?: {} }
    'banners.store': { paramsTuple?: []; params?: {} }
    'banners.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'banners.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'banners.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.reviews': { paramsTuple?: []; params?: {} }
    'reviews.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'reviews.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.questions': { paramsTuple?: []; params?: {} }
    'questions.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'questions.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.pages': { paramsTuple?: []; params?: {} }
    'pages.create': { paramsTuple?: []; params?: {} }
    'pages.store': { paramsTuple?: []; params?: {} }
    'pages.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'pages.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'pages.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.posts': { paramsTuple?: []; params?: {} }
    'posts.create': { paramsTuple?: []; params?: {} }
    'posts.store': { paramsTuple?: []; params?: {} }
    'posts.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'posts.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'posts.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.faqs': { paramsTuple?: []; params?: {} }
    'faqs.create': { paramsTuple?: []; params?: {} }
    'faqs.store': { paramsTuple?: []; params?: {} }
    'faqs.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'faqs.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'faqs.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.certificates': { paramsTuple?: []; params?: {} }
    'certificates.create': { paramsTuple?: []; params?: {} }
    'certificates.store': { paramsTuple?: []; params?: {} }
    'certificates.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'certificates.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'certificates.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.retailers': { paramsTuple?: []; params?: {} }
    'retailers.create': { paramsTuple?: []; params?: {} }
    'retailers.store': { paramsTuple?: []; params?: {} }
    'retailers.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retailers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retailers.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.leads': { paramsTuple?: []; params?: {} }
    'leads.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.newsletter': { paramsTuple?: []; params?: {} }
    'newsletter.export': { paramsTuple?: []; params?: {} }
    'admin.returns': { paramsTuple?: []; params?: {} }
    'returns.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.inventory': { paramsTuple?: []; params?: {} }
    'inventory.adjust': { paramsTuple?: []; params?: {} }
    'admin.blocked_phones': { paramsTuple?: []; params?: {} }
    'blocked_phones.store': { paramsTuple?: []; params?: {} }
    'blocked_phones.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.audit_logs': { paramsTuple?: []; params?: {} }
    'admin.settings': { paramsTuple?: []; params?: {} }
    'settings.update': { paramsTuple?: []; params?: {} }
    'admin.staff': { paramsTuple?: []; params?: {} }
    'staff.store': { paramsTuple?: []; params?: {} }
    'staff.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'staff.setup_two_factor': { paramsTuple?: []; params?: {} }
    'staff.enable_two_factor': { paramsTuple?: []; params?: {} }
    'staff.disable_two_factor': { paramsTuple?: []; params?: {} }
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
    'admin.dashboard': { paramsTuple?: []; params?: {} }
    'admin.products': { paramsTuple?: []; params?: {} }
    'admin.products.create': { paramsTuple?: []; params?: {} }
    'admin.products.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.categories': { paramsTuple?: []; params?: {} }
    'categories.create': { paramsTuple?: []; params?: {} }
    'categories.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.orders': { paramsTuple?: []; params?: {} }
    'orders.export': { paramsTuple?: []; params?: {} }
    'admin.orders.show': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'orders.print': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'admin.customers': { paramsTuple?: []; params?: {} }
    'customers.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.coupons': { paramsTuple?: []; params?: {} }
    'coupons.create': { paramsTuple?: []; params?: {} }
    'coupons.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.flash_sales': { paramsTuple?: []; params?: {} }
    'flash_sales.create': { paramsTuple?: []; params?: {} }
    'flash_sales.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.banners': { paramsTuple?: []; params?: {} }
    'banners.create': { paramsTuple?: []; params?: {} }
    'banners.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.reviews': { paramsTuple?: []; params?: {} }
    'admin.questions': { paramsTuple?: []; params?: {} }
    'admin.pages': { paramsTuple?: []; params?: {} }
    'pages.create': { paramsTuple?: []; params?: {} }
    'pages.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.posts': { paramsTuple?: []; params?: {} }
    'posts.create': { paramsTuple?: []; params?: {} }
    'posts.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.faqs': { paramsTuple?: []; params?: {} }
    'faqs.create': { paramsTuple?: []; params?: {} }
    'faqs.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.certificates': { paramsTuple?: []; params?: {} }
    'certificates.create': { paramsTuple?: []; params?: {} }
    'certificates.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.retailers': { paramsTuple?: []; params?: {} }
    'retailers.create': { paramsTuple?: []; params?: {} }
    'retailers.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.leads': { paramsTuple?: []; params?: {} }
    'admin.newsletter': { paramsTuple?: []; params?: {} }
    'newsletter.export': { paramsTuple?: []; params?: {} }
    'admin.returns': { paramsTuple?: []; params?: {} }
    'admin.inventory': { paramsTuple?: []; params?: {} }
    'admin.blocked_phones': { paramsTuple?: []; params?: {} }
    'admin.audit_logs': { paramsTuple?: []; params?: {} }
    'admin.settings': { paramsTuple?: []; params?: {} }
    'admin.staff': { paramsTuple?: []; params?: {} }
    'staff.setup_two_factor': { paramsTuple?: []; params?: {} }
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
    'admin.dashboard': { paramsTuple?: []; params?: {} }
    'admin.products': { paramsTuple?: []; params?: {} }
    'admin.products.create': { paramsTuple?: []; params?: {} }
    'admin.products.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.categories': { paramsTuple?: []; params?: {} }
    'categories.create': { paramsTuple?: []; params?: {} }
    'categories.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.orders': { paramsTuple?: []; params?: {} }
    'orders.export': { paramsTuple?: []; params?: {} }
    'admin.orders.show': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'orders.print': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'admin.customers': { paramsTuple?: []; params?: {} }
    'customers.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.coupons': { paramsTuple?: []; params?: {} }
    'coupons.create': { paramsTuple?: []; params?: {} }
    'coupons.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.flash_sales': { paramsTuple?: []; params?: {} }
    'flash_sales.create': { paramsTuple?: []; params?: {} }
    'flash_sales.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.banners': { paramsTuple?: []; params?: {} }
    'banners.create': { paramsTuple?: []; params?: {} }
    'banners.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.reviews': { paramsTuple?: []; params?: {} }
    'admin.questions': { paramsTuple?: []; params?: {} }
    'admin.pages': { paramsTuple?: []; params?: {} }
    'pages.create': { paramsTuple?: []; params?: {} }
    'pages.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.posts': { paramsTuple?: []; params?: {} }
    'posts.create': { paramsTuple?: []; params?: {} }
    'posts.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.faqs': { paramsTuple?: []; params?: {} }
    'faqs.create': { paramsTuple?: []; params?: {} }
    'faqs.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.certificates': { paramsTuple?: []; params?: {} }
    'certificates.create': { paramsTuple?: []; params?: {} }
    'certificates.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.retailers': { paramsTuple?: []; params?: {} }
    'retailers.create': { paramsTuple?: []; params?: {} }
    'retailers.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.leads': { paramsTuple?: []; params?: {} }
    'admin.newsletter': { paramsTuple?: []; params?: {} }
    'newsletter.export': { paramsTuple?: []; params?: {} }
    'admin.returns': { paramsTuple?: []; params?: {} }
    'admin.inventory': { paramsTuple?: []; params?: {} }
    'admin.blocked_phones': { paramsTuple?: []; params?: {} }
    'admin.audit_logs': { paramsTuple?: []; params?: {} }
    'admin.settings': { paramsTuple?: []; params?: {} }
    'admin.staff': { paramsTuple?: []; params?: {} }
    'staff.setup_two_factor': { paramsTuple?: []; params?: {} }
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
    'products.store': { paramsTuple?: []; params?: {} }
    'products.clone': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'products.upload_image': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.store': { paramsTuple?: []; params?: {} }
    'orders.bulk_status': { paramsTuple?: []; params?: {} }
    'orders.update_status': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'coupons.store': { paramsTuple?: []; params?: {} }
    'flash_sales.store': { paramsTuple?: []; params?: {} }
    'banners.store': { paramsTuple?: []; params?: {} }
    'pages.store': { paramsTuple?: []; params?: {} }
    'posts.store': { paramsTuple?: []; params?: {} }
    'faqs.store': { paramsTuple?: []; params?: {} }
    'certificates.store': { paramsTuple?: []; params?: {} }
    'retailers.store': { paramsTuple?: []; params?: {} }
    'inventory.adjust': { paramsTuple?: []; params?: {} }
    'blocked_phones.store': { paramsTuple?: []; params?: {} }
    'staff.store': { paramsTuple?: []; params?: {} }
    'staff.enable_two_factor': { paramsTuple?: []; params?: {} }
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
  PUT: {
    'products.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'orders.update_note': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'customers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'coupons.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flash_sales.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'banners.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'reviews.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'questions.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'pages.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'posts.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'faqs.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'certificates.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retailers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'leads.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'returns.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'settings.update': { paramsTuple?: []; params?: {} }
    'staff.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'account.update_address': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'account.update_profile': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.change_password': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
  }
  DELETE: {
    'products.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'products.delete_image': { paramsTuple: [ParamValue,ParamValue]; params: {'id': ParamValue,'imageId': ParamValue} }
    'categories.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'coupons.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flash_sales.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'banners.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'reviews.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'questions.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'pages.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'posts.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'faqs.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'certificates.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retailers.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'blocked_phones.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'staff.disable_two_factor': { paramsTuple?: []; params?: {} }
    'cart.remove_item': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'cart.remove_coupon': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'account.delete_address': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
    'account.destroy': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
  }
  PATCH: {
    'cart.update_item': { paramsTuple: [ParamValue,ParamValue]; params: {'locale': ParamValue,'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}