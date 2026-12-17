import { Link, usePage } from '@inertiajs/react'

/**
 * Logo tạm thời. Ảnh gốc có tỉ lệ khoảng 4,6 : 1, "size" là chiều cao tính bằng px
 */
export default function Logo({ size = 28 }: { size?: number }) {
  const { props } = usePage()
  return (
    <Link href={`/${props.locale}`} aria-label="Enso" className="inline-flex">
      <img src="/images/logo-enso.png" alt="Enso" height={size} style={{ height: size, width: 'auto' }} />
    </Link>
  )
}
