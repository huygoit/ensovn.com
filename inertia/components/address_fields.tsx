import { useEffect, useState } from 'react'
import { Field } from '~/components/ui'
import { useI18n } from '~/hooks/use_i18n'

type Option = { code: number; name: string }

/**
 * Chọn tỉnh/thành và phường/xã theo mô hình 2 cấp, danh sách phường tải theo tỉnh
 */
export default function AddressFields(props: {
  provinces: Option[]
  provinceCode: number | ''
  wardCode: number | ''
  onProvince: (code: number | '') => void
  onWard: (code: number | '') => void
  errors: { provinceCode?: string; wardCode?: string }
}) {
  const { t } = useI18n()
  const [wards, setWards] = useState<Option[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!props.provinceCode) {
      setWards([])
      return
    }
    setLoading(true)
    fetch(`/api/locations/${props.provinceCode}/wards`)
      .then((r) => r.json())
      .then(setWards)
      .finally(() => setLoading(false))
  }, [props.provinceCode])

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label={t('checkout.province')} error={props.errors.provinceCode} htmlFor="provinceCode">
        <select
          id="provinceCode"
          className="input"
          value={props.provinceCode}
          aria-invalid={Boolean(props.errors.provinceCode)}
          onChange={(e) => {
            props.onProvince(e.target.value ? Number(e.target.value) : '')
            props.onWard('')
          }}
          required
        >
          <option value="">{t('checkout.selectProvince')}</option>
          {props.provinces.map((p) => (
            <option key={p.code} value={p.code}>
              {p.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label={t('checkout.ward')} error={props.errors.wardCode} htmlFor="wardCode">
        <select
          id="wardCode"
          className="input"
          value={props.wardCode}
          aria-invalid={Boolean(props.errors.wardCode)}
          onChange={(e) => props.onWard(e.target.value ? Number(e.target.value) : '')}
          disabled={!props.provinceCode || loading}
          required
        >
          <option value="">{loading ? t('common.loading') : t('checkout.selectWard')}</option>
          {wards.map((w) => (
            <option key={w.code} value={w.code}>
              {w.name}
            </option>
          ))}
        </select>
      </Field>
    </div>
  )
}
