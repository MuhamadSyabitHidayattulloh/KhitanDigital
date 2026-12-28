'use client'

import { Send } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  MAX_WISH_GUESTS,
  WISH_STATUSES,
  formatWishTime,
  type Guest,
  type Wish,
  type WishStatus,
} from '@/lib/invitation'
import { createClient } from '@/lib/supabase/client'
import { useToast } from './toast-provider'

const GUEST_OPTIONS = [1, 2, 3, 4, MAX_WISH_GUESTS]

const STATUS_LABELS: Record<WishStatus, string> = {
  Hadir: 'Hadir',
  'Masih Ragu': 'Masih Ragu',
  'Tidak Hadir': 'Berhalangan',
}

const BADGE_CLASSES: Record<WishStatus, string> = {
  Hadir: 'bg-success-soft text-success-ink',
  'Masih Ragu': 'bg-warn-soft text-warn-ink',
  'Tidak Hadir': 'bg-danger-soft text-danger-ink',
}

function badgeLabel(wish: Wish): string {
  if (wish.status === 'Hadir') {
    return `Hadir${wish.jumlah_tamu ? ` (${wish.jumlah_tamu})` : ''}`
  }
  return wish.status === 'Masih Ragu' ? 'Ragu' : 'Absen'
}

interface WishesSectionProps {
  guest: Guest
  initialWishes: Wish[]
}

export function WishesSection({ guest, initialWishes }: WishesSectionProps) {
  const showToast = useToast()
  const [wishes, setWishes] = useState<Wish[]>(initialWishes)
  const [nama, setNama] = useState(guest.matched ? guest.nama : '')
  const [status, setStatus] = useState<WishStatus>('Hadir')
  const [jumlahTamu, setJumlahTamu] = useState('1')
  const [pesan, setPesan] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    const channel = supabase
      .channel('wishes-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'wishes' },
        (payload: { new: Wish }) => {
          const row = payload.new
          setWishes((current) =>
            current.some((wish) => wish.id === row.id) ? current : [row, ...current],
          )
        },
      )
      .subscribe()

    return () => {
      void supabase.removeChannel(channel)
    }
  }, [])

  const stats = useMemo(
    () => ({
      hadir: wishes.filter((wish) => wish.status === 'Hadir').length,
      ragu: wishes.filter((wish) => wish.status === 'Masih Ragu').length,
      tidak: wishes.filter((wish) => wish.status === 'Tidak Hadir').length,
    }),
    [wishes],
  )

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedName = nama.trim()
    const trimmedMessage = pesan.trim()
    if (!trimmedName || !trimmedMessage) {
      showToast('Mohon lengkapi nama dan doa')
      return
    }
    if (submitting) return

    setSubmitting(true)
    const supabase = createClient()
    const { data, error } = await supabase
      .from('wishes')
      .insert({
        nama: trimmedName,
        status,
        jumlah_tamu: status === 'Hadir' ? Number(jumlahTamu) : 0,
        pesan: trimmedMessage,
        tamu_slug: guest.slug,
      })
      .select('id, nama, status, jumlah_tamu, pesan, created_at')
      .single()
    setSubmitting(false)

    if (error || !data) {
      showToast('Gagal mengirim ucapan. Silakan coba lagi.')
      return
    }

    const saved = data as Wish
    setWishes((current) =>
      current.some((wish) => wish.id === saved.id) ? current : [saved, ...current],
    )
    setPesan('')
    showToast('Terima kasih atas ucapan & doanya')
  }

  return (
    <section
      id="ucapan"
      className="relative px-6 pt-12 pb-16 paper-texture reveal reveal-stagger"
      style={{ background: 'linear-gradient(180deg, #EAF3FF 0%, #F4F9FF 45%, #DCEEFF 100%)' }}
    >
      <div className="text-center mb-6 space-y-1 stagger-item">
        <p className="text-[10px] uppercase tracking-[0.28em] text-blue-main font-bold">
          Doa Restu
        </p>
        <h3 className="font-display text-3xl font-bold text-blue-deep">Ucapan &amp; Doa</h3>
        <p className="text-xs text-ink-blue/70 max-w-xs mx-auto pt-1">
          Tuliskan ucapan dan doa terbaik untuk Abicandra Raqila Putra.
        </p>
      </div>

      <div className="rounded-full bg-paper border border-sky-soft/80 shadow-sm px-4 py-2.5 mb-6 flex items-center justify-around divide-x divide-sky-glow anim-pop d-2">
        <div className="flex-1 text-center">
          <span id="stat-hadir" className="font-display text-lg font-bold text-success">
            {stats.hadir}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-ink-blue/65 font-semibold ml-1">
            Hadir
          </span>
        </div>
        <div className="flex-1 text-center">
          <span id="stat-ragu" className="font-display text-lg font-bold text-warn">
            {stats.ragu}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-ink-blue/65 font-semibold ml-1">
            Ragu
          </span>
        </div>
        <div className="flex-1 text-center">
          <span id="stat-tidak" className="font-display text-lg font-bold text-danger">
            {stats.tidak}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-ink-blue/65 font-semibold ml-1">
            Absen
          </span>
        </div>
      </div>

      <form
        id="wish-form"
        onSubmit={handleSubmit}
        className="stationery-card rounded-3xl p-6 space-y-5 anim-rise-tilt d-3"
      >
        <div>
          <label
            htmlFor="wish-name"
            className="block text-[10px] uppercase tracking-[0.2em] font-bold text-blue-main mb-1"
          >
            Nama
          </label>
          <input
            id="wish-name"
            type="text"
            required
            maxLength={80}
            placeholder="Tulis nama Anda"
            value={nama}
            onChange={(event) => setNama(event.target.value)}
            readOnly={guest.matched}
            className={`guestbook-input w-full px-1 py-2 text-sm text-ink-blue placeholder:text-ink-blue/40 ${
              guest.matched ? 'font-semibold text-blue-deep' : ''
            }`}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="wish-status"
              className="block text-[10px] uppercase tracking-[0.2em] font-bold text-blue-main mb-1"
            >
              Kehadiran
            </label>
            <select
              id="wish-status"
              value={status}
              onChange={(event) => setStatus(event.target.value as WishStatus)}
              className="guestbook-input w-full px-1 py-2 text-sm text-ink-blue"
            >
              {WISH_STATUSES.map((wishStatus) => (
                <option key={wishStatus} value={wishStatus}>
                  {STATUS_LABELS[wishStatus]}
                </option>
              ))}
            </select>
          </div>
          <div id="guest-count-wrap" style={{ opacity: status === 'Hadir' ? 1 : 0.4 }}>
            <label
              htmlFor="wish-guests"
              className="block text-[10px] uppercase tracking-[0.2em] font-bold text-blue-main mb-1"
            >
              Jumlah Tamu
            </label>
            <select
              id="wish-guests"
              value={jumlahTamu}
              onChange={(event) => setJumlahTamu(event.target.value)}
              disabled={status !== 'Hadir'}
              className="guestbook-input w-full px-1 py-2 text-sm text-ink-blue disabled:cursor-not-allowed"
            >
              {GUEST_OPTIONS.map((count) => (
                <option key={count} value={count}>
                  {count === MAX_WISH_GUESTS ? `${count}+ Orang` : `${count} Orang`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="wish-message"
            className="block text-[10px] uppercase tracking-[0.2em] font-bold text-blue-main mb-1"
          >
            Ucapan &amp; Doa
          </label>
          <textarea
            id="wish-message"
            rows={3}
            required
            maxLength={400}
            placeholder="Tuliskan doa terbaik untuk Abicandra..."
            value={pesan}
            onChange={(event) => setPesan(event.target.value)}
            className="guestbook-input w-full px-1 py-2 text-sm text-ink-blue placeholder:text-ink-blue/40 resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-blue w-full inline-flex items-center justify-center gap-2 py-3 rounded-full font-display text-sm font-semibold cursor-pointer disabled:opacity-70"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>Kirim Ucapan &amp; Doa</span>
        </button>
      </form>

      <div className="mt-7 flex items-center justify-between stagger-item">
        <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-blue-deep">
          Semua Ucapan (<span id="total-wishes">{wishes.length}</span>)
        </p>
      </div>
      <div
        id="wishes-list"
        className="comments-scroll mt-3 space-y-3 max-h-[420px] overflow-y-auto pr-1 stagger-item"
      >
        {wishes.length === 0 ? (
          <div className="rounded-2xl bg-paper/80 border border-dashed border-sky-soft p-6 text-center text-xs text-ink-blue/60">
            Belum ada ucapan. Jadilah yang pertama mengirimkan doa untuk Abicandra.
          </div>
        ) : (
          wishes.map((wish) => (
            <article key={wish.id} className="prayer-note rounded-r-2xl px-4 py-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h5 className="text-sm font-bold text-blue-deep truncate">{wish.nama}</h5>
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${BADGE_CLASSES[wish.status]}`}
                >
                  {badgeLabel(wish)}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-ink-blue/85 leading-relaxed">{wish.pesan}</p>
              <p className="text-[10px] text-ink-blue/45">{formatWishTime(wish.created_at)}</p>
            </article>
          ))
        )}
      </div>
    </section>
  )
}
