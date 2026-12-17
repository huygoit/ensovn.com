import { useState } from 'react'
import { useForm } from '@inertiajs/react'
import { CircleCheckBig } from 'lucide-react'
import Turnstile from '~/components/turnstile'
import { Field } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

/**
 * Form liên hệ đăng ký đại lý hoặc tư vấn doanh nghiệp
 */
export default function LeadForm({ type, provinces }: { type: 'dealer' | 'business'; provinces?: { code: number; name: string }[] }) {
  const { t, path } = useI18n()
  const [done, setDone] = useState(false)
  const form = useForm({ type, name: '', phone: '', email: '', company: '', provinceCode: '' as number | '', message: '', turnstileToken: '' })

  if (done) {
    return (
      <div className="flex flex-col items-center py-10 text-center">
        <CircleCheckBig size={48} className="text-accent" />
        <p className="mt-4 font-semibold text-ink">{t('pages.leadSubmitted')}</p>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        form.transform((d) => ({ ...d, provinceCode: d.provinceCode || undefined, email: d.email || undefined }))
        form.post(path('/leads'), { preserveScroll: true, onSuccess: () => setDone(true) })
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <Field label={t('pages.leadName')} error={form.errors.name}>
        <input className="input" required value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} />
      </Field>
      <Field label={t('checkout.phone')} error={form.errors.phone}>
        <input className="input" type="tel" required value={form.data.phone} onChange={(e) => form.setData('phone', e.target.value)} />
      </Field>
      <Field label={t('checkout.email')} error={form.errors.email}>
        <input className="input" type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
      </Field>
      <Field label={t('pages.leadCompany')} error={form.errors.company}>
        <input className="input" value={form.data.company} onChange={(e) => form.setData('company', e.target.value)} />
      </Field>
      {provinces && (
        <Field label={t('checkout.province')} className="sm:col-span-2">
          <select className="input" value={form.data.provinceCode} onChange={(e) => form.setData('provinceCode', e.target.value ? Number(e.target.value) : '')}>
            <option value="">{t('checkout.selectProvince')}</option>
            {provinces.map((p) => (
              <option key={p.code} value={p.code}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
      )}
      <Field label={t('pages.leadMessage')} error={form.errors.message} className="sm:col-span-2">
        <textarea className="input" rows={4} value={form.data.message} onChange={(e) => form.setData('message', e.target.value)} />
      </Field>
      <div className="sm:col-span-2">
        <Turnstile onToken={(token) => form.setData('turnstileToken', token)} />
      </div>
      <button type="submit" disabled={form.processing} className="btn-primary sm:col-span-2">
        {type === 'dealer' ? t('nav.dealer') : t('pages.businessCta')}
      </button>
    </form>
  )
}
