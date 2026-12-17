/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { authThrottle } from '#start/limiter'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'
import i18nManager from '@adonisjs/i18n/services/main'

/**
 * Trang gốc chuyển hướng sang ngôn ngữ phù hợp với trình duyệt
 */
router.get('/', ({ request, response }) => {
  const locale = i18nManager.getSupportedLocaleFor(request.languages()) ?? i18nManager.defaultLocale
  return response.redirect(`/${locale}`)
})

/**
 * Các trang cửa hàng có tiền tố ngôn ngữ: /vi/..., /en/...
 */
router
  .group(() => {
    router.on('/').renderInertia('home', {}).as('home')
  })
  .prefix('/:locale')
  .where('locale', /^(vi|en)$/)

router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create'])
    router.post('signup', [controllers.NewAccount, 'store']).use(authThrottle)

    router.get('login', [controllers.Session, 'create'])
    router.post('login', [controllers.Session, 'store']).use(authThrottle)
  })
  .use(middleware.guest())

router
  .group(() => {
    router.on('/dashboard').renderInertia('dashboard', {}).as('dashboard')
    router.post('logout', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())
