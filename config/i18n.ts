import app from '@adonisjs/core/services/app'
import { defineConfig, formatters, loaders } from '@adonisjs/i18n'

const i18nConfig = defineConfig({
  defaultLocale: 'vi',
  supportedLocales: ['vi', 'en'],
  formatter: formatters.icu(),

  loaders: [
    /**
     * Đọc bản dịch từ thư mục "resources/lang/<locale>"
     */
    loaders.fs({
      location: app.languageFilesPath(),
    }),
  ],
})

export default i18nConfig
