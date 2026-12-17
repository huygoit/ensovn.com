import { useState } from 'react'
import { useForm } from '@inertiajs/react'
import { Trash2 } from 'lucide-react'
import AccountLayout from '~/layouts/account'
import { Field, Modal } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

type Props = { profile: { fullName: string | null; email: string; phone: string | null; marketingOptIn: boolean; hasPassword: boolean; emailVerified: boolean } }

export default function Profile({ profile }: Props) {
  const { t, path } = useI18n()
  const info = useForm({ fullName: profile.fullName ?? '', phone: profile.phone ?? '', marketingOptIn: profile.marketingOptIn })
  const password = useForm({ currentPassword: '', password: '', passwordConfirmation: '' })
  const remove = useForm({ password: '' })
  const [deleteOpen, setDeleteOpen] = useState(false)

  return (
    <AccountLayout title={t('account.profile')}>
      <div className="space-y-6">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            info.transform((d) => ({ ...d, phone: d.phone || undefined }))
            info.put(path('/account/profile'), { preserveScroll: true })
          }}
          className="card space-y-4 p-5 sm:p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t('auth.fullName')} error={info.errors.fullName}>
              <input className="input" required value={info.data.fullName} onChange={(e) => info.setData('fullName', e.target.value)} />
            </Field>
            <Field label={t('account.phone')} error={info.errors.phone}>
              <input className="input" type="tel" value={info.data.phone} onChange={(e) => info.setData('phone', e.target.value)} />
            </Field>
            <Field label={t('auth.email')} className="sm:col-span-2">
              <input className="input" value={profile.email} disabled />
            </Field>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={info.data.marketingOptIn} onChange={(e) => info.setData('marketingOptIn', e.target.checked)} className="size-4 accent-primary" />
            {t('account.marketing')}
          </label>
          <button type="submit" disabled={info.processing} className="btn-primary">
            {t('common.save')}
          </button>
        </form>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            password.put(path('/account/password'), { preserveScroll: true, onSuccess: () => password.reset() })
          }}
          className="card space-y-4 p-5 sm:p-6"
        >
          <h2 className="text-lg font-bold">{t('account.changePassword')}</h2>
          {profile.hasPassword && (
            <Field label={t('account.currentPassword')} error={password.errors.currentPassword}>
              <input className="input" type="password" autoComplete="current-password" required value={password.data.currentPassword} onChange={(e) => password.setData('currentPassword', e.target.value)} />
            </Field>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t('account.newPassword')} error={password.errors.password}>
              <input className="input" type="password" autoComplete="new-password" required minLength={8} value={password.data.password} onChange={(e) => password.setData('password', e.target.value)} />
            </Field>
            <Field label={t('auth.passwordConfirm')} error={password.errors.passwordConfirmation}>
              <input className="input" type="password" autoComplete="new-password" required value={password.data.passwordConfirmation} onChange={(e) => password.setData('passwordConfirmation', e.target.value)} />
            </Field>
          </div>
          <button type="submit" disabled={password.processing} className="btn-primary">
            {t('common.save')}
          </button>
        </form>

        <div className="card border-rose-200 p-5 sm:p-6">
          <h2 className="text-lg font-bold text-sale">{t('account.deleteTitle')}</h2>
          <p className="mt-2 text-sm text-slate-600">{t('account.deleteText')}</p>
          <button type="button" onClick={() => setDeleteOpen(true)} className="btn-outline btn-sm mt-4 border-rose-300 text-sale">
            <Trash2 size={15} /> {t('account.deleteTitle')}
          </button>
        </div>
      </div>

      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)} title={t('account.deleteTitle')}>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            remove.delete(path('/account'))
          }}
          className="space-y-4"
        >
          <p className="text-sm text-slate-600">{t('account.deleteText')}</p>
          {profile.hasPassword && (
            <Field label={t('account.deleteConfirm')} error={remove.errors.password}>
              <input className="input" type="password" required value={remove.data.password} onChange={(e) => remove.setData('password', e.target.value)} />
            </Field>
          )}
          <button type="submit" disabled={remove.processing} className="btn w-full bg-sale text-white hover:bg-sale/90">
            {t('account.deleteButton')}
          </button>
        </form>
      </Modal>
    </AccountLayout>
  )
}
