import { Link, useForm } from '@inertiajs/react'
import AuthCard from '~/components/auth_card'
import Turnstile from '~/components/turnstile'
import { Field } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

export default function ForgotPassword() {
  const { t, path } = useI18n()
  const form = useForm({ email: '', turnstileToken: '' })
  return (
    <AuthCard title={t('auth.forgotTitle')} subtitle={t('auth.forgotSub')}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          form.post(path('/forgot-password'))
        }}
        className="space-y-4"
      >
        <Field label={t('auth.email')} error={form.errors.email} htmlFor="email">
          <input id="email" type="email" autoComplete="email" required className="input" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
        </Field>
        <Turnstile onToken={(token) => form.setData('turnstileToken', token)} />
        <button type="submit" disabled={form.processing} className="btn-primary w-full">
          {t('auth.forgotButton')}
        </button>
      </form>
      <p className="mt-6 text-center text-sm">
        <Link href={path('/login')} className="font-semibold text-primary hover:underline">
          ← {t('common.login')}
        </Link>
      </p>
    </AuthCard>
  )
}
