import { useEffect, useState } from 'react'
import { Link, router, useForm, usePage } from '@inertiajs/react'
import { Banknote, CreditCard, Lock, MapPin, ShieldCheck } from 'lucide-react'
import StoreLayout from '~/layouts/store'
import Seo from '~/components/seo'
import AddressFields from '~/components/address_fields'
import { CouponInput, Totals } from '~/components/order_summary'
import { Field, ProductImage } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'
import { formatPrice } from '~/lib/format'
import { trackEvent } from '~/lib/analytics'
import type { CartSummaryData } from '~/types'

type SavedAddress = { id: number; fullName: string; phone: string; provinceCode: number; wardCode: number; addressLine: string; isDefault: boolean; label: string }
type Props = {
  summary: CartSummaryData
  provinces: { code: number; name: string }[]
  vnpayEnabled: boolean
  addresses: SavedAddress[]
  defaults: { customerName: string; email: string; phone: string }
}

export default function Checkout({ summary, provinces, vnpayEnabled, addresses, defaults }: Props) {
  const { t, path } = useI18n()
  const { user, footerPages } = usePage().props
  const preferred = addresses.find((a) => a.isDefault) ?? addresses[0]
  const [addressId, setAddressId] = useState<number | 'new'>(preferred?.id ?? 'new')

  const form = useForm({
    customerName: preferred?.fullName ?? defaults.customerName,
    phone: preferred?.phone ?? defaults.phone,
    email: defaults.email,
    provinceCode: (preferred?.provinceCode ?? '') as number | '',
    wardCode: (preferred?.wardCode ?? '') as number | '',
    addressLine: preferred?.addressLine ?? '',
    note: '',
    paymentMethod: 'cod' as 'cod' | 'vnpay',
    vatRequested: false,
    vatCompanyName: '',
    vatTaxCode: '',
    vatAddress: '',
    vatEmail: '',
    consent: false,
    marketingOptIn: false,
    saveAddress: Boolean(user) && addresses.length === 0,
  })
  const shippingKnown = Boolean(form.data.provinceCode) || summary.shippingFee === 0

  // Đổi tỉnh thì tải lại phí vận chuyển
  useEffect(() => {
    router.reload({ data: { province: form.data.provinceCode || undefined }, only: ['summary'] })
  }, [form.data.provinceCode])

  useEffect(() => {
    trackEvent('begin_checkout', { value: summary.total })
  }, [])

  function chooseAddress(id: number | 'new') {
    setAddressId(id)
    const a = addresses.find((x) => x.id === id)
    if (a) form.setData((d) => ({ ...d, customerName: a.fullName, phone: a.phone, provinceCode: a.provinceCode, wardCode: a.wardCode, addressLine: a.addressLine }))
    else form.setData((d) => ({ ...d, provinceCode: '', wardCode: '', addressLine: '' }))
  }

  const terms = footerPages.find((p) => p.slug.includes('dieu-khoan') || p.slug.includes('terms'))
  const privacy = footerPages.find((p) => p.slug.includes('bao-mat') || p.slug.includes('privacy'))
  const consentText = t('checkout.consent', { terms: '§T§', privacy: '§P§' }).split(/(§T§|§P§)/)

  return (
    <StoreLayout hideMobileNav>
      <Seo title={t('checkout.title')} noindex />
      <div className="container-page py-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-extrabold sm:text-3xl">{t('checkout.title')}</h1>
          <span className="flex items-center gap-1.5 text-sm text-slate-500">
            <Lock size={15} className="text-accent" /> {t('checkout.secure')}
          </span>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            form.post(path('/checkout'))
          }}
          className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-8"
        >
          <div className="space-y-6">
            {!user && (
              <p className="rounded-2xl bg-primary-50 px-4 py-3 text-sm text-ink">
                {t('checkout.loginPrompt')}{' '}
                <Link href={path(`/login?next=${encodeURIComponent(path('/checkout'))}`)} className="font-semibold text-primary underline">
                  {t('checkout.loginLink')}
                </Link>
              </p>
            )}

            <Section title={t('checkout.shippingAddress')} step={1}>
              {addresses.length > 0 && (
                <div className="mb-5 space-y-2">
                  {addresses.map((a) => (
                    <label key={a.id} className={`flex cursor-pointer gap-3 rounded-xl border-2 p-3 text-sm ${addressId === a.id ? 'border-primary bg-primary-50' : 'border-slate-200'}`}>
                      <input type="radio" name="address" checked={addressId === a.id} onChange={() => chooseAddress(a.id)} className="mt-1 accent-primary" />
                      <span>
                        <span className="font-semibold text-ink">
                          {a.fullName} · {a.phone}
                        </span>
                        <span className="block text-slate-500">{a.label}</span>
                      </span>
                    </label>
                  ))}
                  <label className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-3 text-sm ${addressId === 'new' ? 'border-primary bg-primary-50' : 'border-slate-200'}`}>
                    <input type="radio" name="address" checked={addressId === 'new'} onChange={() => chooseAddress('new')} className="accent-primary" />
                    <MapPin size={16} className="text-primary" /> {t('account.addAddress')}
                  </label>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t('checkout.fullName')} error={form.errors.customerName} htmlFor="customerName">
                  <input id="customerName" className="input" autoComplete="name" required value={form.data.customerName} onChange={(e) => form.setData('customerName', e.target.value)} aria-invalid={Boolean(form.errors.customerName)} />
                </Field>
                <Field label={t('checkout.phone')} error={form.errors.phone} htmlFor="phone">
                  <input id="phone" className="input" type="tel" inputMode="tel" autoComplete="tel" required value={form.data.phone} onChange={(e) => form.setData('phone', e.target.value)} aria-invalid={Boolean(form.errors.phone)} />
                </Field>
                <Field label={t('checkout.email')} error={form.errors.email} hint={t('checkout.emailHint')} htmlFor="email" className="sm:col-span-2">
                  <input id="email" className="input" type="email" autoComplete="email" required value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} aria-invalid={Boolean(form.errors.email)} />
                </Field>
              </div>
              {addressId === 'new' || !addresses.length ? (
                <div className="mt-4 space-y-4">
                  <AddressFields
                    provinces={provinces}
                    provinceCode={form.data.provinceCode}
                    wardCode={form.data.wardCode}
                    onProvince={(code) => form.setData('provinceCode', code)}
                    onWard={(code) => form.setData('wardCode', code)}
                    errors={form.errors}
                  />
                  <Field label={t('checkout.addressLine')} error={form.errors.addressLine} htmlFor="addressLine">
                    <input id="addressLine" className="input" autoComplete="street-address" required value={form.data.addressLine} onChange={(e) => form.setData('addressLine', e.target.value)} aria-invalid={Boolean(form.errors.addressLine)} />
                  </Field>
                  {user && (
                    <label className="flex items-center gap-2 text-sm text-slate-600">
                      <input type="checkbox" checked={form.data.saveAddress} onChange={(e) => form.setData('saveAddress', e.target.checked)} className="size-4 accent-primary" />
                      {t('account.addAddress')}
                    </label>
                  )}
                </div>
              ) : null}
              <Field label={t('checkout.note')} className="mt-4" htmlFor="note">
                <textarea id="note" className="input" rows={2} maxLength={500} placeholder={t('checkout.notePlaceholder')} value={form.data.note} onChange={(e) => form.setData('note', e.target.value)} />
              </Field>
            </Section>

            <Section title={t('checkout.payment')} step={2}>
              <div className="space-y-3">
                <PaymentOption checked={form.data.paymentMethod === 'cod'} onChange={() => form.setData('paymentMethod', 'cod')} icon={<Banknote size={22} />} title={t('checkout.cod')} desc={t('checkout.codDesc')} />
                <PaymentOption
                  checked={form.data.paymentMethod === 'vnpay'}
                  onChange={() => form.setData('paymentMethod', 'vnpay')}
                  icon={<CreditCard size={22} />}
                  title={t('checkout.vnpay')}
                  desc={vnpayEnabled ? t('checkout.vnpayDesc') : t('checkout.vnpayUnavailable')}
                  disabled={!vnpayEnabled}
                />
              </div>
              {form.errors.paymentMethod && <p className="field-error">{form.errors.paymentMethod}</p>}

              <label className="mt-5 flex items-center gap-2.5 text-sm font-medium text-ink">
                <input type="checkbox" checked={form.data.vatRequested} onChange={(e) => form.setData('vatRequested', e.target.checked)} className="size-4 accent-primary" />
                {t('checkout.vat')}
              </label>
              {form.data.vatRequested && (
                <div className="mt-4 grid gap-4 rounded-2xl bg-mist p-4 sm:grid-cols-2">
                  <Field label={t('checkout.companyName')} error={form.errors.vatCompanyName} className="sm:col-span-2">
                    <input className="input" required value={form.data.vatCompanyName} onChange={(e) => form.setData('vatCompanyName', e.target.value)} />
                  </Field>
                  <Field label={t('checkout.taxCode')} error={form.errors.vatTaxCode}>
                    <input className="input" required inputMode="numeric" value={form.data.vatTaxCode} onChange={(e) => form.setData('vatTaxCode', e.target.value)} />
                  </Field>
                  <Field label={t('checkout.invoiceEmail')} error={form.errors.vatEmail}>
                    <input className="input" type="email" value={form.data.vatEmail} onChange={(e) => form.setData('vatEmail', e.target.value)} />
                  </Field>
                  <Field label={t('checkout.companyAddress')} error={form.errors.vatAddress} className="sm:col-span-2">
                    <input className="input" required value={form.data.vatAddress} onChange={(e) => form.setData('vatAddress', e.target.value)} />
                  </Field>
                </div>
              )}
            </Section>
          </div>

          <aside className="lg:sticky lg:top-36 lg:self-start">
            <div className="card space-y-5 p-5">
              <h2 className="font-bold">{t('checkout.orderSummary', { count: summary.count })}</h2>
              <ul className="max-h-72 space-y-3 overflow-y-auto pr-1">
                {summary.lines.map((line) => (
                  <li key={line.id} className="flex gap-3">
                    <span className="relative size-14 shrink-0">
                      <span className="block size-14 overflow-hidden rounded-xl border border-slate-100">
                        <ProductImage src={line.image} alt={line.name} />
                      </span>
                      <span className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-white">{line.quantity}</span>
                    </span>
                    <span className="min-w-0 flex-1 text-sm">
                      <span className="line-clamp-2 font-medium text-ink">{line.name}</span>
                      {line.variantLabel && <span className="text-xs text-slate-500">{line.variantLabel}</span>}
                    </span>
                    <span className="text-sm font-semibold text-ink">{formatPrice(line.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <CouponInput summary={summary} only={['summary']} />
              <Totals summary={summary} shippingKnown={shippingKnown} />

              <label className="flex items-start gap-2.5 text-[13px] leading-relaxed text-slate-600">
                <input type="checkbox" required checked={form.data.consent} onChange={(e) => form.setData('consent', e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-primary" />
                <span>
                  {consentText.map((part, i) =>
                    part === '§T§' ? (
                      <a key={i} href={terms ? path(`/pages/${terms.slug}`) : '#'} target="_blank" className="font-medium text-primary underline">
                        {t('checkout.terms')}
                      </a>
                    ) : part === '§P§' ? (
                      <a key={i} href={privacy ? path(`/pages/${privacy.slug}`) : '#'} target="_blank" className="font-medium text-primary underline">
                        {t('checkout.privacy')}
                      </a>
                    ) : (
                      part
                    )
                  )}
                </span>
              </label>
              {form.errors.consent && <p className="field-error">{form.errors.consent}</p>}
              <label className="flex items-center gap-2.5 text-[13px] text-slate-600">
                <input type="checkbox" checked={form.data.marketingOptIn} onChange={(e) => form.setData('marketingOptIn', e.target.checked)} className="size-4 accent-primary" />
                {t('checkout.marketing')}
              </label>

              <button type="submit" disabled={form.processing} className="btn-primary btn-lg w-full">
                {form.processing
                  ? t('checkout.placing')
                  : shippingKnown
                    ? `${t('checkout.placeOrder')} · ${formatPrice(summary.total)}`
                    : t('checkout.placeOrder')}
              </button>
              <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                <ShieldCheck size={14} className="text-accent" /> {t('checkout.secure')}
              </p>
            </div>
          </aside>
        </form>
      </div>
    </StoreLayout>
  )
}

function Section({ title, step, children }: { title: string; step: number; children: React.ReactNode }) {
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="mb-5 flex items-center gap-3 text-lg font-bold">
        <span className="flex size-7 items-center justify-center rounded-full bg-primary text-sm text-white">{step}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

function PaymentOption(props: { checked: boolean; onChange: () => void; icon: React.ReactNode; title: string; desc: string; disabled?: boolean }) {
  return (
    <label className={`flex items-center gap-3 rounded-xl border-2 p-4 ${props.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} ${props.checked ? 'border-primary bg-primary-50' : 'border-slate-200 hover:border-slate-300'}`}>
      <input type="radio" name="paymentMethod" checked={props.checked} onChange={props.onChange} disabled={props.disabled} className="accent-primary" />
      <span className="text-primary">{props.icon}</span>
      <span>
        <span className="block font-semibold text-ink">{props.title}</span>
        <span className="text-sm text-slate-500">{props.desc}</span>
      </span>
    </label>
  )
}
