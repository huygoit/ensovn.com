/* eslint-disable prettier/prettier */
/// <reference path="../manifest.d.ts" />

import type { ExtractBody, ExtractErrorResponse, ExtractQuery, ExtractQueryForGet, ExtractRawResponse, ExtractResponse, Method, PathWithRegistry, PatternsByMethod, RouteWithRegistry } from '@tuyau/core/types'
import type { InferInput, SimpleError } from '@vinejs/vine/types'
import type { routes } from './index.ts'

export type ParamValue = string | number | bigint | boolean

export interface Registry {
  'drive.fs.serve': {
    methods: ["GET","HEAD"]
    pattern: '/uploads/*'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { '*': ParamValue[] }
      query: {}
      response: unknown
      errorResponse: unknown
      rawResponse: ExtractRawResponse<unknown>
    }
  }
  'seo.sitemap': {
    methods: ["GET","HEAD"]
    pattern: '/sitemap.xml'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/seo_controller').default['sitemap']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/seo_controller').default['sitemap']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/seo_controller').default['sitemap']>>>
    }
  }
  'seo.robots': {
    methods: ["GET","HEAD"]
    pattern: '/robots.txt'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/seo_controller').default['robots']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/seo_controller').default['robots']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/seo_controller').default['robots']>>>
    }
  }
  'payments.vnpay_return': {
    methods: ["GET","HEAD"]
    pattern: '/payment/vnpay/return'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/payments_controller').default['vnpayReturn']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/payments_controller').default['vnpayReturn']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/payments_controller').default['vnpayReturn']>>>
    }
  }
  'payments.vnpay_ipn': {
    methods: ["GET","HEAD"]
    pattern: '/payment/vnpay/ipn'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/payments_controller').default['vnpayIpn']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/payments_controller').default['vnpayIpn']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/payments_controller').default['vnpayIpn']>>>
    }
  }
  'auth.google_redirect': {
    methods: ["GET","HEAD"]
    pattern: '/oauth/google'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['googleRedirect']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['googleRedirect']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['googleRedirect']>>>
    }
  }
  'auth.google_callback': {
    methods: ["GET","HEAD"]
    pattern: '/oauth/google/callback'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['googleCallback']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['googleCallback']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['googleCallback']>>>
    }
  }
  'checkout.wards': {
    methods: ["GET","HEAD"]
    pattern: '/api/locations/:province/wards'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { province: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/checkout_controller').default['wards']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/checkout_controller').default['wards']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/checkout_controller').default['wards']>>>
    }
  }
  'home': {
    methods: ["GET","HEAD"]
    pattern: '/:locale'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/home_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/home_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/home_controller').default['index']>>>
    }
  }
  'products.index': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/products'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/products_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/products_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/products_controller').default['index']>>>
    }
  }
  'products.show': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/products/:slug'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; slug: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/products_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/products_controller').default['show']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/products_controller').default['show']>>>
    }
  }
  'products.suggest': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/search/suggest'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/products_controller').default['suggest']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/products_controller').default['suggest']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/products_controller').default['suggest']>>>
    }
  }
  'cart': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/cart'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['show']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['show']>>>
    }
  }
  'cart.add_item': {
    methods: ["POST"]
    pattern: '/:locale/cart/items'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').cartItemValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').cartItemValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['addItem']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['addItem']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['addItem']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'cart.update_item': {
    methods: ["PATCH"]
    pattern: '/:locale/cart/items/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').cartQuantityValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').cartQuantityValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['updateItem']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['updateItem']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['updateItem']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'cart.remove_item': {
    methods: ["DELETE"]
    pattern: '/:locale/cart/items/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['removeItem']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['removeItem']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['removeItem']>>>
    }
  }
  'cart.apply_coupon': {
    methods: ["POST"]
    pattern: '/:locale/cart/coupon'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').couponValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').couponValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['applyCoupon']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['applyCoupon']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['applyCoupon']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'cart.remove_coupon': {
    methods: ["DELETE"]
    pattern: '/:locale/cart/coupon'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['removeCoupon']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['removeCoupon']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/cart_controller').default['removeCoupon']>>>
    }
  }
  'checkout': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/checkout'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/checkout_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/checkout_controller').default['show']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/checkout_controller').default['show']>>>
    }
  }
  'checkout.store': {
    methods: ["POST"]
    pattern: '/:locale/checkout'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').checkoutValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').checkoutValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/checkout_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/checkout_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/checkout_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'orders.track': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/track-order'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['track']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['track']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['track']>>>
    }
  }
  'orders.lookup': {
    methods: ["POST"]
    pattern: '/:locale/track-order'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').trackOrderValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').trackOrderValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['lookup']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['lookup']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['lookup']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'orders.show': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/orders/:code'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; code: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['show']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['show']>>>
    }
  }
  'orders.thank_you': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/orders/:code/thank-you'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; code: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['thankYou']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['thankYou']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['thankYou']>>>
    }
  }
  'orders.cancel': {
    methods: ["POST"]
    pattern: '/:locale/orders/:code/cancel'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; code: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['cancel']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['cancel']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['cancel']>>>
    }
  }
  'orders.pay': {
    methods: ["POST"]
    pattern: '/:locale/orders/:code/pay'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; code: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['pay']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['pay']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['pay']>>>
    }
  }
  'orders.reorder': {
    methods: ["POST"]
    pattern: '/:locale/orders/:code/reorder'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; code: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['reorder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['reorder']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['reorder']>>>
    }
  }
  'orders.request_return': {
    methods: ["POST"]
    pattern: '/:locale/orders/:code/return'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').returnRequestValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; code: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').returnRequestValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['requestReturn']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['requestReturn']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/orders_controller').default['requestReturn']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'engagement.store_review': {
    methods: ["POST"]
    pattern: '/:locale/products/:id/reviews'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').reviewValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').reviewValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['storeReview']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['storeReview']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['storeReview']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'engagement.store_question': {
    methods: ["POST"]
    pattern: '/:locale/products/:id/questions'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').questionValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').questionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['storeQuestion']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['storeQuestion']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['storeQuestion']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'engagement.notify_stock': {
    methods: ["POST"]
    pattern: '/:locale/stock-notifications'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').emailOnlyValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').emailOnlyValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['notifyStock']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['notifyStock']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['notifyStock']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'engagement.toggle_wishlist': {
    methods: ["POST"]
    pattern: '/:locale/wishlist/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['toggleWishlist']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['toggleWishlist']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['toggleWishlist']>>>
    }
  }
  'engagement.subscribe': {
    methods: ["POST"]
    pattern: '/:locale/newsletter'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').emailOnlyValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').emailOnlyValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['subscribe']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['subscribe']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['subscribe']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'engagement.store_lead': {
    methods: ["POST"]
    pattern: '/:locale/leads'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').leadValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').leadValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['storeLead']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['storeLead']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/engagement_controller').default['storeLead']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'pages.show': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/pages/:slug'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; slug: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['page']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['page']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['page']>>>
    }
  }
  'blog': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/blog'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['blog']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['blog']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['blog']>>>
    }
  }
  'blog.show': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/blog/:slug'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; slug: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['post']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['post']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['post']>>>
    }
  }
  'faq': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/faq'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['faq']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['faq']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['faq']>>>
    }
  }
  'guides': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/guide'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['guides']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['guides']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['guides']>>>
    }
  }
  'guide': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/guide/:slug'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; slug: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['guide']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['guide']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['guide']>>>
    }
  }
  'proof': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/proof'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['proof']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['proof']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['proof']>>>
    }
  }
  'whereToBuy': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/where-to-buy'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['whereToBuy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['whereToBuy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['whereToBuy']>>>
    }
  }
  'dealer': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/dealer'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['dealer']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['dealer']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['dealer']>>>
    }
  }
  'business': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/business'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['business']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['business']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store/content_controller').default['business']>>>
    }
  }
  'login': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/login'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showLogin']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showLogin']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showLogin']>>>
    }
  }
  'auth.login': {
    methods: ["POST"]
    pattern: '/:locale/login'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth').loginValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/auth').loginValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['login']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['login']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['login']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'signup': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/signup'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showSignup']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showSignup']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showSignup']>>>
    }
  }
  'auth.signup': {
    methods: ["POST"]
    pattern: '/:locale/signup'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth').signupValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/auth').signupValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['signup']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['signup']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['signup']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.show_forgot': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/forgot-password'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showForgot']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showForgot']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showForgot']>>>
    }
  }
  'auth.forgot': {
    methods: ["POST"]
    pattern: '/:locale/forgot-password'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth').forgotPasswordValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/auth').forgotPasswordValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['forgot']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['forgot']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['forgot']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.show_reset': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/reset-password/:token'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; token: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showReset']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showReset']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showReset']>>>
    }
  }
  'auth.reset': {
    methods: ["POST"]
    pattern: '/:locale/reset-password'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth').resetPasswordValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/auth').resetPasswordValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['reset']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['reset']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['reset']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.verify_email': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/verify-email/:token'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; token: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['verifyEmail']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['verifyEmail']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['verifyEmail']>>>
    }
  }
  'logout': {
    methods: ["POST"]
    pattern: '/:locale/logout'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['logout']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['logout']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['logout']>>>
    }
  }
  'auth.resend_verification': {
    methods: ["POST"]
    pattern: '/:locale/verify-email/resend'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['resendVerification']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['resendVerification']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['resendVerification']>>>
    }
  }
  'auth.show_two_factor': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/login/2fa'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showTwoFactor']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showTwoFactor']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['showTwoFactor']>>>
    }
  }
  'auth.verify_two_factor': {
    methods: ["POST"]
    pattern: '/:locale/login/2fa'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth').twoFactorValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/auth').twoFactorValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['verifyTwoFactor']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['verifyTwoFactor']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['verifyTwoFactor']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'account': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/account'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['overview']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['overview']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['overview']>>>
    }
  }
  'account.orders': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/account/orders'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['orders']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['orders']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['orders']>>>
    }
  }
  'account.addresses': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/account/addresses'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['addresses']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['addresses']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['addresses']>>>
    }
  }
  'account.save_address': {
    methods: ["POST"]
    pattern: '/:locale/account/addresses'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').addressValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').addressValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['saveAddress']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['saveAddress']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['saveAddress']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'account.update_address': {
    methods: ["PUT"]
    pattern: '/:locale/account/addresses/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').addressValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').addressValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['saveAddress']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['saveAddress']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['saveAddress']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'account.delete_address': {
    methods: ["DELETE"]
    pattern: '/:locale/account/addresses/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { locale: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['deleteAddress']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['deleteAddress']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['deleteAddress']>>>
    }
  }
  'account.wishlist': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/account/wishlist'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['wishlist']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['wishlist']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['wishlist']>>>
    }
  }
  'account.coupons': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/account/coupons'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['coupons']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['coupons']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['coupons']>>>
    }
  }
  'account.profile': {
    methods: ["GET","HEAD"]
    pattern: '/:locale/account/profile'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['profile']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['profile']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['profile']>>>
    }
  }
  'account.update_profile': {
    methods: ["PUT"]
    pattern: '/:locale/account/profile'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth').profileValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/auth').profileValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['updateProfile']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['updateProfile']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['updateProfile']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'account.change_password': {
    methods: ["PUT"]
    pattern: '/:locale/account/password'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth').changePasswordValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/auth').changePasswordValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['changePassword']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['changePassword']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['changePassword']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'account.destroy': {
    methods: ["DELETE"]
    pattern: '/:locale/account'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth').deleteAccountValidator)>>
      paramsTuple: [ParamValue]
      params: { locale: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/auth').deleteAccountValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['destroy']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/account_controller').default['destroy']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
}

export namespace Route {
  export type Request<Name extends keyof typeof routes> = RouteWithRegistry.Request<typeof routes, Name>
  export type Response<Name extends keyof typeof routes> = RouteWithRegistry.Response<typeof routes, Name>
  export type Params<Name extends keyof typeof routes> = RouteWithRegistry.Params<typeof routes, Name>
  export type Body<Name extends keyof typeof routes> = RouteWithRegistry.Body<typeof routes, Name>
  export type Query<Name extends keyof typeof routes> = RouteWithRegistry.Query<typeof routes, Name>
  export type Error<Name extends keyof typeof routes> = RouteWithRegistry.Error<typeof routes, Name>
}

export namespace Path {
  export type Request<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Request<typeof routes, M, P>
  export type Response<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Response<typeof routes, M, P>
  export type Params<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Params<typeof routes, M, P>
  export type Body<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Body<typeof routes, M, P>
  export type Query<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Query<typeof routes, M, P>
  export type Error<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Error<typeof routes, M, P>
}
