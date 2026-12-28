'use client'

import { useEffect, useState } from 'react'

const UNITS = [
  { id: 'cd-days', label: 'Hari' },
  { id: 'cd-hours', label: 'Jam' },
  { id: 'cd-minutes', label: 'Menit' },
  { id: 'cd-seconds', label: 'Detik' },
] as const

const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

function pad(value: number): string {
  return String(Math.max(0, value)).padStart(2, '0')
}

function splitRemaining(diffMs: number): number[] {
  const safe = Math.max(0, diffMs)
  return [
    Math.floor(safe / DAY),
    Math.floor((safe % DAY) / HOUR),
    Math.floor((safe % HOUR) / MINUTE),
    Math.floor((safe % MINUTE) / SECOND),
  ]
}

export function Countdown({ targetIso }: { targetIso: string }) {
  const target = new Date(targetIso).getTime()
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const interval = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [])

  const elapsed = now !== null && now >= target
  const parts = now === null ? [0, 0, 0, 0] : splitRemaining(target - now)

  return (
    <>
      <p
        id="countdown-label"
        className="text-[10px] uppercase tracking-[0.26em] text-blue-main font-bold mb-3"
      >
        {elapsed ? 'Acara Sedang Berlangsung' : 'Waktu Menuju Acara'}
      </p>
      <div className="rounded-2xl bg-sky-mist/85 border border-sky-soft/70 py-4 px-2 grid grid-cols-4 divide-x divide-sky-soft/80 shadow-sm">
        {parts.map((value, index) => (
          <div key={UNITS[index].id} className="px-1">
            <div
              id={UNITS[index].id}
              className="font-display text-2xl sm:text-3xl font-bold text-blue-deep leading-none"
            >
              {pad(value)}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-blue-main/80 font-semibold mt-1.5">
              {UNITS[index].label}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
