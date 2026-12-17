import { Link, useForm } from '@inertiajs/react'
import AuthCard, { GoogleButton } from '~/components/auth_card'
import { Field } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

export default function Login({ next }: { next: string | null }) {
  const { t, path } = useI18n()
  const form = useForm({ email: '', password: '', remember: true, next: next ?? '' })

  return (
    <AuthCard title={t('auth.loginTitle')} subtitle={t('auth.loginSub')}>
      <GoogleButton next={next} />
      <form
        onSubmit={(e) => {
          e.preventDefault()
          form.post(path('/login'), { onFinish: () => form.reset('password') })
        }}
        className="space-y-4"
      >
        <Field label={t('auth.email')} error={form.errors.email} htmlFor="email">
          <input id="email" type="email" autoComplete="email" required className="input" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
        </Field>
        <Field label={t('auth.password')} error={form.errors.password} htmlFor="password">
          <input id="password" type="password" autoComplete="current-password" required className="input" value={form.data.password} onChange={(e) => form.setData('password', e.target.value)} />
        </Field>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-slate-600">
            <input type="checkbox" checked={form.data.remember} onChange={(e) => form.setData('remember', e.target.checked)} className="size-4 accent-primary" />
            {t('auth.remember')}
          </label>
          <Link href={path('/forgot-password')} className="font-medium text-primary hover:underline">
            {t('auth.forgot')}
          </Link>
        </div>
        <button type="submit" disabled={form.processing} className="btn-primary w-full">
          {t('auth.loginTitle')}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        {t('auth.noAccount')}{' '}
        <Link href={path('/signup')} className="font-semibold text-primary hover:underline">
          {t('common.signup')}
        </Link>
      </p>
    </AuthCard>
  )
}
