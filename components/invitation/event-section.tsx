'use client'

import { CalendarDays, CalendarPlus, Clock, Copy, MapPin, Navigation } from 'lucide-react'
import Image from 'next/image'
import cloudsMoons from '@/public/images/invitation/clouds-moons.jpg'
import { EVENT } from '@/lib/invitation'
import { copyText } from '@/lib/clipboard'
import { AcaraCharms, AcaraDivider } from './ornaments'
import { useToast } from './toast-provider'

export function EventSection() {
  const showToast = useToast()

  const handleCopyAddress = async () => {
    const copied = await copyText(EVENT.fullAddress)
    showToast(copied ? 'Alamat berhasil disalin' : 'Gagal menyalin')
  }

  return (
    <section
      id="acara"
      className="relative px-6 pt-16 pb-2 reveal reveal-stagger"
      style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #F5FAFF 55%, #EAF3FF 100%)' }}
    >
      <Image
        src={cloudsMoons}
        alt=""
        className="absolute -top-14 left-0 w-full h-auto art-blend seam-fade-both opacity-85 pointer-events-none select-none live-motion anim-cloud-live"
      />
      <AcaraCharms />

      <div className="relative z-10 text-center mb-7 space-y-1 stagger-item">
        <p className="text-[10px] uppercase tracking-[0.28em] text-blue-main font-bold">
          Informasi Acara
        </p>
        <h3 className="font-display text-3xl font-bold text-blue-deep">Rangkaian Acara</h3>
      </div>

      <div className="relative z-10 invite-ticket rounded-3xl overflow-hidden anim-rise-tilt d-2">
        <div className="relative bg-gradient-to-br from-blue-deep via-blue-main to-[#3b82f6] text-center py-6 px-5 text-paper overflow-hidden">
          <p className="font-arabic text-2xl text-gold-soft leading-none">وَلِيمَةُ الْخِتَانِ</p>
          <h4 className="font-display text-lg font-semibold tracking-wide mt-1">
            Syukuran Khitanan
          </h4>
          <p className="text-[11px] text-sky-glow/90 mt-0.5">Kamis, 31 Desember 2026</p>
        </div>

        <div className="px-6 py-6 space-y-4">
          <div className="flex items-start gap-3.5 anim-slide-left d-3">
            <div className="w-10 h-10 rounded-xl bg-sky-mist border border-sky-soft flex items-center justify-center text-blue-main shrink-0">
              <CalendarDays className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-[0.18em] text-blue-main font-bold">
                Hari &amp; Tanggal
              </p>
              <p className="font-display text-xl font-bold text-blue-deep leading-snug">
                Kamis, 31 Desember 2026
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 anim-slide-right d-4">
            <div className="w-10 h-10 rounded-xl bg-sky-mist border border-sky-soft flex items-center justify-center text-blue-main shrink-0">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-[0.18em] text-blue-main font-bold">
                Waktu
              </p>
              <p className="text-base font-bold text-blue-deep">11.00 s.d. 17.00 WIB</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 anim-slide-left d-5">
            <div className="w-10 h-10 rounded-xl bg-sky-mist border border-sky-soft flex items-center justify-center text-blue-main shrink-0">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-[0.18em] text-blue-main font-bold">
                Lokasi
              </p>
              <p className="font-display text-lg font-bold text-blue-deep">{EVENT.venue}</p>
              <p className="text-xs text-ink-blue/80 leading-relaxed mt-0.5">{EVENT.address}</p>
            </div>
          </div>
        </div>

        <div className="ticket-notch-row px-6 py-5 bg-sky-mist/50 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={EVENT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-blue inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold tracking-wide"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Buka Google Maps</span>
            </a>
            <a
              href={EVENT.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-sky-line bg-paper hover:bg-sky-pale text-blue-deep text-xs font-bold tracking-wide transition"
            >
              <CalendarPlus className="w-4 h-4 text-blue-main" aria-hidden="true" />
              <span>Google Kalender</span>
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopyAddress}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-[11px] font-semibold text-blue-main hover:text-blue-deep transition cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Salin Alamat Lengkap</span>
          </button>
        </div>
      </div>

      <AcaraDivider />
    </section>
  )
}
