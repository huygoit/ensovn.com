import { useForm } from '@inertiajs/react'
import { ShieldCheck } from 'lucide-react'
import AuthCard from '~/components/auth_card'
import { Field } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

export default function TwoFactor() {
  const { t, path } = useI18n()
  const form = useForm({ code: '' })
  return (
    <AuthCard title={t('auth.twoFactorTitle')} subtitle={t('auth.twoFactorSub')}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          form.post(path('/login/2fa'))
        }}
        className="space-y-4"
      >
        <Field error={form.errors.code}>
          <input
            autoFocus
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            required
            className="input h-14 text-center font-mono text-2xl tracking-[0.5em]"
            value={form.data.code}
            onChange={(e) => form.setData('code', e.target.value.replace(/\D/g, ''))}
            aria-label={t('auth.twoFactorTitle')}
          />
        </Field>
        <button type="submit" disabled={form.processing} className="btn-primary w-full">
          <ShieldCheck size={18} /> {t('common.submit')}
        </button>
      </form>
    </AuthCard>
  )
}
