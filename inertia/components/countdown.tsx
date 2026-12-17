import { useEffect, useState } from 'react'

function remaining(endsAt: string) {
  return Math.max(0, Math.floor((new Date(endsAt).getTime() - Date.now()) / 1000))
}

/**
 * Đồng hồ đếm ngược; render server để trống số giây tránh lệch khi hydrate
 */
export default function Countdown({ endsAt, onEnd }: { endsAt: string; onEnd?: () => void }) {
  const [seconds, setSeconds] = useState<number | null>(null)

  useEffect(() => {
    setSeconds(remaining(endsAt))
    const timer = setInterval(() => {
      const value = remaining(endsAt)
      setSeconds(value)
      if (value === 0) {
        clearInterval(timer)
        onEnd?.()
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [endsAt])

  const s = seconds ?? 0
  const parts = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]
  const visible = parts[0] > 0 ? parts : parts.slice(1)

  return (
    <span className="inline-flex items-center gap-1" role="timer">
      {visible.map((value, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <span className="font-bold">:</span>}
          <span className="min-w-8 rounded-md bg-ink px-1.5 py-1 text-center text-sm font-bold text-white tabular-nums">
            {seconds === null ? '--' : String(value).padStart(2, '0')}
          </span>
        </span>
      ))}
    </span>
  )
}
