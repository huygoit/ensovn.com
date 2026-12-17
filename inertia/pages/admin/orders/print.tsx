import { useEffect } from 'react'
import { Head } from '@inertiajs/react'

type Item = { name: string; variantLabel: string | null; quantity: number; lineTotal: number }
type Order = {
  code: string
  customerName: string
  phone: string
  address: string
  note: string | null
  paymentMethod: string
  paymentStatus: string
  total: number
  shippingFee: number
  items: Item[]
  createdAt: string
  store: { companyName: string; phone: string; address: string }
}

const money = (v: number) => `${new Intl.NumberFormat('vi-VN').format(v)}₫`

export default function PrintSlip({ order }: { order: Order }) {
  useEffect(() => {
    const t = setTimeout(() => window.print(), 400)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="mx-auto max-w-xl bg-white p-8 text-sm text-black">
      <Head title={`Phiếu giao ${order.code}`} />
      <div className="flex items-start justify-between border-b border-black pb-3">
        <div>
          <p className="text-lg font-extrabold">ENSO</p>
          <p>{order.store.companyName}</p>
          <p>{order.store.address}</p>
          <p>{order.store.phone}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-extrabold">PHIẾU GIAO HÀNG</p>
          <p className="font-mono">{order.code}</p>
          <p>{new Date(order.createdAt).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}</p>
        </div>
      </div>
      <div className="mt-4">
        <p className="font-bold">Người nhận</p>
        <p>{order.customerName} · {order.phone}</p>
        <p>{order.address}</p>
        {order.note && <p>Ghi chú: {order.note}</p>}
      </div>
      <table className="mt-4 w-full border-t border-black">
        <tbody>
          {order.items.map((i, n) => (
            <tr key={n} className="border-b border-slate-300">
              <td className="py-1.5">
                {i.name}
                {i.variantLabel ? ` (${i.variantLabel})` : ''}
              </td>
              <td className="py-1.5 text-center">x{i.quantity}</td>
              <td className="py-1.5 text-right">{money(i.lineTotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 text-right">
        <p>Phí vận chuyển: {money(order.shippingFee)}</p>
        <p className="text-lg font-extrabold">
          {order.paymentStatus === 'paid' ? 'ĐÃ THANH TOÁN' : 'THU HỘ (COD)'}: {money(order.total)}
        </p>
      </div>
      <div className="mt-10 flex justify-between text-center">
        <div>
          <p className="font-bold">Người gửi</p>
          <p className="mt-12 text-xs">(Ký, ghi rõ họ tên)</p>
        </div>
        <div>
          <p className="font-bold">Người nhận</p>
          <p className="mt-12 text-xs">(Ký, ghi rõ họ tên)</p>
        </div>
      </div>
      <style>{`@media print { @page { margin: 12mm } body { background: white } }`}</style>
    </div>
  )
}
