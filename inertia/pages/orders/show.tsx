import { useState } from 'react'
import { router, useForm, usePage } from '@inertiajs/react'
import { CreditCard, ImagePlus, RotateCcw, Undo2, XCircle } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import OrderDetail, { type OrderData } from '~/components/order_detail'
import { Breadcrumbs, Field, Modal } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

type Props = { order: OrderData & { returnStatus: string | null }; paymentMinutes: number | null }

export default function OrderShow({ order, paymentMinutes }: Props) {
  const { t, path } = useI18n()
  const { user } = usePage().props
  const [cancelOpen, setCancelOpen] = useState(false)
  const [returnOpen, setReturnOpen] = useState(false)
  const cancelForm = useForm({ reason: '' })
  const returnForm = useForm<{ reason: string; description: string; images: File[] }>({ reason: 'defective', description: '', images: [] })

  return (
    <StoreLayout>
      <Seo title={`${t('order.detail')} ${order.code}`} noindex />
      <div className="container-page max-w-3xl pb-10">
        <Breadcrumbs
          items={[
            { label: t('common.home'), href: path('/') },
            ...(user ? [{ label: t('account.orders'), href: path('/account/orders') }] : [{ label: t('nav.trackOrder'), href: path('/track-order') }]),
            { label: order.code },
          ]}
        />

        {order.canPay && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm">
            <p className="text-amber-900">{t('order.payPending', { minutes: paymentMinutes ?? 30 })}</p>
            <button type="button" onClick={() => router.post(path(`/orders/${order.code}/pay`))} className="btn-primary btn-sm">
              <CreditCard size={15} /> {t('order.payNow')}
            </button>
          </div>
        )}

        <OrderDetail order={order} />

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={() => router.post(path(`/orders/${order.code}/reorder`))} className="btn-primary">
            <RotateCcw size={16} /> {t('order.reorder')}
          </button>
          {order.canCancel && (
            <button type="button" onClick={() => setCancelOpen(true)} className="btn-outline text-sale">
              <XCircle size={16} /> {t('order.cancel')}
            </button>
          )}
          {order.canReturn && (
            <button type="button" onClick={() => setReturnOpen(true)} className="btn-outline">
              <Undo2 size={16} /> {t('order.requestReturn')}
            </button>
          )}
        </div>
        {order.returnStatus && <p className="mt-4 text-sm text-slate-500">{t('order.returnSubmitted')}</p>}
      </div>

      <Modal open={cancelOpen} onClose={() => setCancelOpen(false)} title={t('order.cancelConfirm')}>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            cancelForm.post(path(`/orders/${order.code}/cancel`), { onSuccess: () => setCancelOpen(false) })
          }}
          className="space-y-4"
        >
          <Field label={t('order.cancelReason')}>
            <input className="input" maxLength={255} value={cancelForm.data.reason} onChange={(e) => cancelForm.setData('reason', e.target.value)} />
          </Field>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setCancelOpen(false)} className="btn-ghost">
              {t('common.back')}
            </button>
            <button type="submit" disabled={cancelForm.processing} className="btn bg-sale text-white hover:bg-sale/90">
              {t('order.cancel')}
            </button>
          </div>
        </form>
      </Modal>

      <Modal open={returnOpen} onClose={() => setReturnOpen(false)} title={t('order.requestReturn')}>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            returnForm.post(path(`/orders/${order.code}/return`), { forceFormData: true, onSuccess: () => setReturnOpen(false) })
          }}
          className="space-y-4"
        >
          <Field label={t('order.returnReason')} error={returnForm.errors.reason}>
            <select className="input" value={returnForm.data.reason} onChange={(e) => returnForm.setData('reason', e.target.value)}>
              {['defective', 'damaged', 'wrong_item', 'other'].map((r) => (
                <option key={r} value={r}>
                  {t(`order.returnReasons.${r}`)}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t('order.returnDescription')} error={returnForm.errors.description}>
            <textarea className="input" rows={4} required minLength={10} value={returnForm.data.description} onChange={(e) => returnForm.setData('description', e.target.value)} />
          </Field>
          <Field label={t('order.returnImages')} error={returnForm.errors.images}>
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 p-3 text-sm text-slate-500 hover:border-primary">
              <ImagePlus size={18} /> {returnForm.data.images.length ? `${returnForm.data.images.length}/4` : 'JPG, PNG, WebP'}
              <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => returnForm.setData('images', Array.from(e.target.files ?? []).slice(0, 4))} />
            </label>
          </Field>
          <button type="submit" disabled={returnForm.processing} className="btn-primary w-full">
            {t('common.submit')}
          </button>
        </form>
      </Modal>
    </StoreLayout>
  )
}
