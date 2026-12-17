import { useState } from 'react'
import { router, useForm } from '@inertiajs/react'
import { MapPin, Pencil, Plus, Trash2 } from 'lucide-react'
import AccountLayout from '~/layouts/account'
import AddressFields from '~/components/address_fields'
import { EmptyState, Field, Modal } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

type Address = { id: number; fullName: string; phone: string; provinceCode: number; wardCode: number; addressLine: string; isDefault: boolean; label: string }
const EMPTY = { fullName: '', phone: '', provinceCode: '' as number | '', wardCode: '' as number | '', addressLine: '', isDefault: false }

export default function Addresses({ addresses, provinces }: { addresses: Address[]; provinces: { code: number; name: string }[] }) {
  const { t, path } = useI18n()
  const [editing, setEditing] = useState<number | 'new' | null>(null)
  const form = useForm(EMPTY)

  function open(address?: Address) {
    form.clearErrors()
    form.setData(address ? { fullName: address.fullName, phone: address.phone, provinceCode: address.provinceCode, wardCode: address.wardCode, addressLine: address.addressLine, isDefault: address.isDefault } : EMPTY)
    setEditing(address?.id ?? 'new')
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const options = { preserveScroll: true, onSuccess: () => setEditing(null) }
    if (editing === 'new') form.post(path('/account/addresses'), options)
    else form.put(path(`/account/addresses/${editing}`), options)
  }

  return (
    <AccountLayout title={t('account.addresses')}>
      <button type="button" onClick={() => open()} className="btn-primary btn-sm mb-4">
        <Plus size={16} /> {t('account.addAddress')}
      </button>
      {addresses.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((a) => (
            <div key={a.id} className={`card p-5 ${a.isDefault ? 'border-primary' : ''}`}>
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-ink">
                  {a.fullName} · {a.phone}
                </p>
                {a.isDefault && <span className="badge bg-primary-50 text-primary">{t('account.default')}</span>}
              </div>
              <p className="mt-1.5 text-sm text-slate-600">{a.label}</p>
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => open(a)} className="btn-ghost btn-sm">
                  <Pencil size={14} /> {t('common.edit')}
                </button>
                {!a.isDefault && (
                  <button type="button" onClick={() => router.put(path(`/account/addresses/${a.id}`), { ...a, isDefault: true }, { preserveScroll: true })} className="btn-ghost btn-sm">
                    {t('account.setDefault')}
                  </button>
                )}
                <button type="button" onClick={() => confirm(t('common.delete') + '?') && router.delete(path(`/account/addresses/${a.id}`), { preserveScroll: true })} className="btn-ghost btn-sm text-sale">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card">
          <EmptyState icon={<MapPin size={34} />} title={t('account.noAddresses')} />
        </div>
      )}

      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing === 'new' ? t('account.addAddress') : t('common.edit')} wide>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t('checkout.fullName')} error={form.errors.fullName}>
              <input className="input" required value={form.data.fullName} onChange={(e) => form.setData('fullName', e.target.value)} />
            </Field>
            <Field label={t('checkout.phone')} error={form.errors.phone}>
              <input className="input" type="tel" required value={form.data.phone} onChange={(e) => form.setData('phone', e.target.value)} />
            </Field>
          </div>
          <AddressFields
            provinces={provinces}
            provinceCode={form.data.provinceCode}
            wardCode={form.data.wardCode}
            onProvince={(code) => form.setData('provinceCode', code)}
            onWard={(code) => form.setData('wardCode', code)}
            errors={form.errors}
          />
          <Field label={t('checkout.addressLine')} error={form.errors.addressLine}>
            <input className="input" required value={form.data.addressLine} onChange={(e) => form.setData('addressLine', e.target.value)} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.data.isDefault} onChange={(e) => form.setData('isDefault', e.target.checked)} className="size-4 accent-primary" />
            {t('account.setDefault')}
          </label>
          <button type="submit" disabled={form.processing} className="btn-primary w-full">
            {t('common.save')}
          </button>
        </form>
      </Modal>
    </AccountLayout>
  )
}
