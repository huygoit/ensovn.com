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
  'admin.dashboard': {
    methods: ["GET","HEAD"]
    pattern: '/admin'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['index']>>>
    }
  }
  'admin.products': {
    methods: ["GET","HEAD"]
    pattern: '/admin/products'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['index']>>>
    }
  }
  'admin.products.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/products/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['create']>>>
    }
  }
  'products.store': {
    methods: ["POST"]
    pattern: '/admin/products'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').productValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').productValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'products.clone': {
    methods: ["POST"]
    pattern: '/admin/products/:id/clone'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['clone']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['clone']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['clone']>>>
    }
  }
  'admin.products.edit': {
    methods: ["GET","HEAD"]
    pattern: '/admin/products/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['edit']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['edit']>>>
    }
  }
  'products.update': {
    methods: ["PUT"]
    pattern: '/admin/products/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').productValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').productValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'products.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/products/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['destroy']>>>
    }
  }
  'products.upload_image': {
    methods: ["POST"]
    pattern: '/admin/products/:id/images'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['uploadImage']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['uploadImage']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['uploadImage']>>>
    }
  }
  'products.delete_image': {
    methods: ["DELETE"]
    pattern: '/admin/products/:id/images/:imageId'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { id: ParamValue; imageId: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['deleteImage']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['deleteImage']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/products_controller').default['deleteImage']>>>
    }
  }
  'admin.categories': {
    methods: ["GET","HEAD"]
    pattern: '/admin/categories'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['index']>>>
    }
  }
  'categories.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/categories/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['create']>>>
    }
  }
  'categories.store': {
    methods: ["POST"]
    pattern: '/admin/categories'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').categoryValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').categoryValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'categories.edit': {
    methods: ["GET","HEAD"]
    pattern: '/admin/categories/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['edit']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['edit']>>>
    }
  }
  'categories.update': {
    methods: ["PUT"]
    pattern: '/admin/categories/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').categoryValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').categoryValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'categories.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/categories/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/categories_controller').default['destroy']>>>
    }
  }
  'admin.orders': {
    methods: ["GET","HEAD"]
    pattern: '/admin/orders'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['index']>>>
    }
  }
  'orders.export': {
    methods: ["GET","HEAD"]
    pattern: '/admin/orders/export'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['export']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['export']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['export']>>>
    }
  }
  'orders.bulk_status': {
    methods: ["POST"]
    pattern: '/admin/orders/bulk-status'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').bulkStatusValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').bulkStatusValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['bulkStatus']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['bulkStatus']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['bulkStatus']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.orders.show': {
    methods: ["GET","HEAD"]
    pattern: '/admin/orders/:code'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { code: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['show']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['show']>>>
    }
  }
  'orders.print': {
    methods: ["GET","HEAD"]
    pattern: '/admin/orders/:code/print'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { code: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['print']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['print']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['print']>>>
    }
  }
  'orders.update_status': {
    methods: ["POST"]
    pattern: '/admin/orders/:code/status'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').orderStatusValidator)>>
      paramsTuple: [ParamValue]
      params: { code: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').orderStatusValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['updateStatus']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['updateStatus']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['updateStatus']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'orders.update_note': {
    methods: ["PUT"]
    pattern: '/admin/orders/:code/note'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').adminNoteValidator)>>
      paramsTuple: [ParamValue]
      params: { code: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').adminNoteValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['updateNote']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['updateNote']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/orders_controller').default['updateNote']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.customers': {
    methods: ["GET","HEAD"]
    pattern: '/admin/customers'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/customers_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/customers_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/customers_controller').default['index']>>>
    }
  }
  'customers.show': {
    methods: ["GET","HEAD"]
    pattern: '/admin/customers/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/customers_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/customers_controller').default['show']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/customers_controller').default['show']>>>
    }
  }
  'customers.update': {
    methods: ["PUT"]
    pattern: '/admin/customers/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/customers_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/customers_controller').default['update']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/customers_controller').default['update']>>>
    }
  }
  'admin.coupons': {
    methods: ["GET","HEAD"]
    pattern: '/admin/coupons'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['index']>>>
    }
  }
  'coupons.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/coupons/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['create']>>>
    }
  }
  'coupons.store': {
    methods: ["POST"]
    pattern: '/admin/coupons'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').couponValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').couponValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'coupons.edit': {
    methods: ["GET","HEAD"]
    pattern: '/admin/coupons/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['edit']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['edit']>>>
    }
  }
  'coupons.update': {
    methods: ["PUT"]
    pattern: '/admin/coupons/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').couponValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').couponValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'coupons.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/coupons/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/coupons_controller').default['destroy']>>>
    }
  }
  'admin.flash_sales': {
    methods: ["GET","HEAD"]
    pattern: '/admin/flash-sales'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['index']>>>
    }
  }
  'flash_sales.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/flash-sales/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['create']>>>
    }
  }
  'flash_sales.store': {
    methods: ["POST"]
    pattern: '/admin/flash-sales'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').flashSaleValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').flashSaleValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'flash_sales.edit': {
    methods: ["GET","HEAD"]
    pattern: '/admin/flash-sales/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['edit']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['edit']>>>
    }
  }
  'flash_sales.update': {
    methods: ["PUT"]
    pattern: '/admin/flash-sales/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').flashSaleValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').flashSaleValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'flash_sales.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/flash-sales/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/flash_sales_controller').default['destroy']>>>
    }
  }
  'admin.banners': {
    methods: ["GET","HEAD"]
    pattern: '/admin/banners'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['index']>>>
    }
  }
  'banners.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/banners/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['create']>>>
    }
  }
  'banners.store': {
    methods: ["POST"]
    pattern: '/admin/banners'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').bannerValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').bannerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'banners.edit': {
    methods: ["GET","HEAD"]
    pattern: '/admin/banners/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['edit']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['edit']>>>
    }
  }
  'banners.update': {
    methods: ["PUT"]
    pattern: '/admin/banners/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').bannerValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').bannerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'banners.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/banners/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/banners_controller').default['destroy']>>>
    }
  }
  'admin.reviews': {
    methods: ["GET","HEAD"]
    pattern: '/admin/reviews'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/reviews_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/reviews_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/reviews_controller').default['index']>>>
    }
  }
  'reviews.update': {
    methods: ["PUT"]
    pattern: '/admin/reviews/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').reviewModerationValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').reviewModerationValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/reviews_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/reviews_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/reviews_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'reviews.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/reviews/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/reviews_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/reviews_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/reviews_controller').default['destroy']>>>
    }
  }
  'admin.questions': {
    methods: ["GET","HEAD"]
    pattern: '/admin/questions'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/questions_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/questions_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/questions_controller').default['index']>>>
    }
  }
  'questions.update': {
    methods: ["PUT"]
    pattern: '/admin/questions/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').questionAnswerValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').questionAnswerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/questions_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/questions_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/questions_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'questions.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/questions/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/questions_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/questions_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/questions_controller').default['destroy']>>>
    }
  }
  'admin.pages': {
    methods: ["GET","HEAD"]
    pattern: '/admin/pages'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['index']>>>
    }
  }
  'pages.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/pages/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['create']>>>
    }
  }
  'pages.store': {
    methods: ["POST"]
    pattern: '/admin/pages'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').pageValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').pageValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'pages.edit': {
    methods: ["GET","HEAD"]
    pattern: '/admin/pages/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['edit']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['edit']>>>
    }
  }
  'pages.update': {
    methods: ["PUT"]
    pattern: '/admin/pages/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').pageValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').pageValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'pages.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/pages/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/content_controller').default['destroy']>>>
    }
  }
  'admin.posts': {
    methods: ["GET","HEAD"]
    pattern: '/admin/posts'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['index']>>>
    }
  }
  'posts.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/posts/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['create']>>>
    }
  }
  'posts.store': {
    methods: ["POST"]
    pattern: '/admin/posts'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').postValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').postValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'posts.edit': {
    methods: ["GET","HEAD"]
    pattern: '/admin/posts/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['edit']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['edit']>>>
    }
  }
  'posts.update': {
    methods: ["PUT"]
    pattern: '/admin/posts/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').postValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').postValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'posts.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/posts/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/posts_controller').default['destroy']>>>
    }
  }
  'admin.faqs': {
    methods: ["GET","HEAD"]
    pattern: '/admin/faqs'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['index']>>>
    }
  }
  'faqs.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/faqs/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['create']>>>
    }
  }
  'faqs.store': {
    methods: ["POST"]
    pattern: '/admin/faqs'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').faqValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').faqValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'faqs.edit': {
    methods: ["GET","HEAD"]
    pattern: '/admin/faqs/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['edit']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['edit']>>>
    }
  }
  'faqs.update': {
    methods: ["PUT"]
    pattern: '/admin/faqs/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').faqValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').faqValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'faqs.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/faqs/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/faqs_controller').default['destroy']>>>
    }
  }
  'admin.certificates': {
    methods: ["GET","HEAD"]
    pattern: '/admin/certificates'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['index']>>>
    }
  }
  'certificates.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/certificates/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['create']>>>
    }
  }
  'certificates.store': {
    methods: ["POST"]
    pattern: '/admin/certificates'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').certificateValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').certificateValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'certificates.edit': {
    methods: ["GET","HEAD"]
    pattern: '/admin/certificates/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['edit']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['edit']>>>
    }
  }
  'certificates.update': {
    methods: ["PUT"]
    pattern: '/admin/certificates/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').certificateValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').certificateValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'certificates.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/certificates/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/certificates_controller').default['destroy']>>>
    }
  }
  'admin.retailers': {
    methods: ["GET","HEAD"]
    pattern: '/admin/retailers'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['index']>>>
    }
  }
  'retailers.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/retailers/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['create']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['create']>>>
    }
  }
  'retailers.store': {
    methods: ["POST"]
    pattern: '/admin/retailers'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').retailerValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').retailerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'retailers.edit': {
    methods: ["GET","HEAD"]
    pattern: '/admin/retailers/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['edit']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['edit']>>>
    }
  }
  'retailers.update': {
    methods: ["PUT"]
    pattern: '/admin/retailers/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').retailerValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').retailerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'retailers.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/retailers/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/retailers_controller').default['destroy']>>>
    }
  }
  'admin.leads': {
    methods: ["GET","HEAD"]
    pattern: '/admin/leads'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/leads_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/leads_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/leads_controller').default['index']>>>
    }
  }
  'leads.update': {
    methods: ["PUT"]
    pattern: '/admin/leads/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').leadStatusValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').leadStatusValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/leads_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/leads_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/leads_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.newsletter': {
    methods: ["GET","HEAD"]
    pattern: '/admin/newsletter'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/newsletter_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/newsletter_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/newsletter_controller').default['index']>>>
    }
  }
  'newsletter.export': {
    methods: ["GET","HEAD"]
    pattern: '/admin/newsletter/export'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/newsletter_controller').default['export']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/newsletter_controller').default['export']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/newsletter_controller').default['export']>>>
    }
  }
  'admin.returns': {
    methods: ["GET","HEAD"]
    pattern: '/admin/returns'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/returns_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/returns_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/returns_controller').default['index']>>>
    }
  }
  'returns.update': {
    methods: ["PUT"]
    pattern: '/admin/returns/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').returnStatusValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').returnStatusValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/returns_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/returns_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/returns_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.inventory': {
    methods: ["GET","HEAD"]
    pattern: '/admin/inventory'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/inventory_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/inventory_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/inventory_controller').default['index']>>>
    }
  }
  'inventory.adjust': {
    methods: ["POST"]
    pattern: '/admin/inventory/adjust'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').stockAdjustValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').stockAdjustValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/inventory_controller').default['adjust']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/inventory_controller').default['adjust']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/inventory_controller').default['adjust']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.blocked_phones': {
    methods: ["GET","HEAD"]
    pattern: '/admin/blocked-phones'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/blocked_phones_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/blocked_phones_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/blocked_phones_controller').default['index']>>>
    }
  }
  'blocked_phones.store': {
    methods: ["POST"]
    pattern: '/admin/blocked-phones'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').blockedPhoneValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').blockedPhoneValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/blocked_phones_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/blocked_phones_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/blocked_phones_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'blocked_phones.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/blocked-phones/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/blocked_phones_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/blocked_phones_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/blocked_phones_controller').default['destroy']>>>
    }
  }
  'admin.audit_logs': {
    methods: ["GET","HEAD"]
    pattern: '/admin/audit-logs'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/audit_logs_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/audit_logs_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/audit_logs_controller').default['index']>>>
    }
  }
  'admin.settings': {
    methods: ["GET","HEAD"]
    pattern: '/admin/settings'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/settings_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/settings_controller').default['edit']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/settings_controller').default['edit']>>>
    }
  }
  'settings.update': {
    methods: ["PUT"]
    pattern: '/admin/settings'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').settingsValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').settingsValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/settings_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/settings_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/settings_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.staff': {
    methods: ["GET","HEAD"]
    pattern: '/admin/staff'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['index']>>>
    }
  }
  'staff.store': {
    methods: ["POST"]
    pattern: '/admin/staff'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').staffValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').staffValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'staff.update': {
    methods: ["PUT"]
    pattern: '/admin/staff/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').staffValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').staffValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'staff.setup_two_factor': {
    methods: ["GET","HEAD"]
    pattern: '/admin/account/2fa'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['setupTwoFactor']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['setupTwoFactor']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['setupTwoFactor']>>>
    }
  }
  'staff.enable_two_factor': {
    methods: ["POST"]
    pattern: '/admin/account/2fa'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').twoFactorValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').twoFactorValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['enableTwoFactor']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['enableTwoFactor']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['enableTwoFactor']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'staff.disable_two_factor': {
    methods: ["DELETE"]
    pattern: '/admin/account/2fa'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').twoFactorValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').twoFactorValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['disableTwoFactor']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['disableTwoFactor']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/staff_controller').default['disableTwoFactor']>>> | { status: 422; response: { errors: SimpleError[] } }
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
