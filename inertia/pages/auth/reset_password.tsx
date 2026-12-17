import { useForm } from '@inertiajs/react'
import AuthCard from '~/components/auth_card'
import { Field } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

export default function ResetPassword({ token }: { token: string }) {
  const { t, path } = useI18n()
  const form = useForm({ token, password: '', passwordConfirmation: '' })
  return (
    <AuthCard title={t('auth.resetTitle')}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          form.post(path('/reset-password'))
        }}
        className="space-y-4"
      >
        <Field label={t('account.newPassword')} error={form.errors.password} hint={t('auth.passwordHint')} htmlFor="password">
          <input id="password" type="password" autoComplete="new-password" required minLength={8} className="input" value={form.data.password} onChange={(e) => form.setData('password', e.target.value)} />
        </Field>
        <Field label={t('auth.passwordConfirm')} error={form.errors.passwordConfirmation} htmlFor="passwordConfirmation">
          <input id="passwordConfirmation" type="password" autoComplete="new-password" required className="input" value={form.data.passwordConfirmation} onChange={(e) => form.setData('passwordConfirmation', e.target.value)} />
        </Field>
        <button type="submit" disabled={form.processing} className="btn-primary w-full">
          {t('auth.resetButton')}
        </button>
      </form>
    </AuthCard>
  )
}
