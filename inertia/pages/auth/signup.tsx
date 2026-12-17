import { Link, useForm } from '@inertiajs/react'
import AuthCard, { GoogleButton } from '~/components/auth_card'
import Turnstile from '~/components/turnstile'
import { Field } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

export default function Signup() {
  const { t, path } = useI18n()
  const form = useForm({ fullName: '', email: '', password: '', passwordConfirmation: '', consent: false, marketingOptIn: false, turnstileToken: '' })

  return (
    <AuthCard title={t('auth.signupTitle')} subtitle={t('auth.signupSub')}>
      <GoogleButton />
      <form
        onSubmit={(e) => {
          e.preventDefault()
          form.post(path('/signup'), { onFinish: () => form.reset('password', 'passwordConfirmation') })
        }}
        className="space-y-4"
      >
        <Field label={t('auth.fullName')} error={form.errors.fullName} htmlFor="fullName">
          <input id="fullName" autoComplete="name" required className="input" value={form.data.fullName} onChange={(e) => form.setData('fullName', e.target.value)} />
        </Field>
        <Field label={t('auth.email')} error={form.errors.email} htmlFor="email">
          <input id="email" type="email" autoComplete="email" required className="input" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
        </Field>
        <Field label={t('auth.password')} error={form.errors.password} hint={t('auth.passwordHint')} htmlFor="password">
          <input id="password" type="password" autoComplete="new-password" required minLength={8} className="input" value={form.data.password} onChange={(e) => form.setData('password', e.target.value)} />
        </Field>
        <Field label={t('auth.passwordConfirm')} error={form.errors.passwordConfirmation} htmlFor="passwordConfirmation">
          <input id="passwordConfirmation" type="password" autoComplete="new-password" required className="input" value={form.data.passwordConfirmation} onChange={(e) => form.setData('passwordConfirmation', e.target.value)} />
        </Field>
        <label className="flex items-start gap-2 text-sm text-slate-600">
          <input type="checkbox" required checked={form.data.consent} onChange={(e) => form.setData('consent', e.target.checked)} className="mt-0.5 size-4 accent-primary" />
          {t('auth.consent')}
        </label>
        {form.errors.consent && <p className="field-error">{form.errors.consent}</p>}
        <label className="flex items-start gap-2 text-sm text-slate-600">
          <input type="checkbox" checked={form.data.marketingOptIn} onChange={(e) => form.setData('marketingOptIn', e.target.checked)} className="mt-0.5 size-4 accent-primary" />
          {t('account.marketing')}
        </label>
        <Turnstile onToken={(token) => form.setData('turnstileToken', token)} />
        <button type="submit" disabled={form.processing} className="btn-primary w-full">
          {t('auth.signupTitle')}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        {t('auth.hasAccount')}{' '}
        <Link href={path('/login')} className="font-semibold text-primary hover:underline">
          {t('common.login')}
        </Link>
      </p>
    </AuthCard>
  )
}
