import { useForm } from '@inertiajs/react'
import { PackageSearch } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import { Field } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

export default function TrackOrder({ code }: { code: string }) {
  const { t, path } = useI18n()
  const form = useForm({ code, phone: '' })

  return (
    <StoreLayout>
      <Seo title={t('order.trackTitle')} description={t('order.trackText')} />
      <div className="container-page flex justify-center py-12">
        <div className="card w-full max-w-md p-6 sm:p-8">
          <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary-50 text-primary">
            <PackageSearch size={28} />
          </span>
          <h1 className="text-2xl font-extrabold">{t('order.trackTitle')}</h1>
          <p className="mt-1 text-sm text-slate-500">{t('order.trackText')}</p>
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              form.post(path('/track-order'))
            }}
          >
            <Field label={t('order.code')} error={form.errors.code} htmlFor="code">
              <input id="code" className="input font-mono uppercase" required placeholder="EN..." value={form.data.code} onChange={(e) => form.setData('code', e.target.value.toUpperCase())} />
            </Field>
            <Field label={t('checkout.phone')} error={form.errors.phone} htmlFor="phone">
              <input id="phone" className="input" type="tel" inputMode="tel" required value={form.data.phone} onChange={(e) => form.setData('phone', e.target.value)} />
            </Field>
            <button type="submit" disabled={form.processing} className="btn-primary w-full">
              {t('order.trackButton')}
            </button>
          </form>
        </div>
      </div>
    </StoreLayout>
  )
}
