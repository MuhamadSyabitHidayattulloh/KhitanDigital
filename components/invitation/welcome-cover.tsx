import { MailOpen } from 'lucide-react'
import Image from 'next/image'
import coverSky from '@/public/images/invitation/cover-sky.jpg'
import mosque from '@/public/images/invitation/mosque.jpg'
import { EVENT, type Guest } from '@/lib/invitation'
import { CoverLanterns } from './lanterns'

interface WelcomeCoverProps {
  guest: Guest
  isOpen: boolean
  onOpen: () => void
}

export function WelcomeCover({ guest, isOpen, onOpen }: WelcomeCoverProps) {
  return (
    <section
      id="welcome-cover"
      className={`flex items-center justify-center overflow-hidden ${isOpen ? 'opened' : 'in-view'}`}
      style={{ background: 'linear-gradient(180deg, #E8F4FF 0%, #F4F9FF 55%, #FFFFFF 100%)' }}
      aria-label="Halaman Pembuka Undangan"
    >
      <div className="absolute inset-0">
        <Image
          src={coverSky}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-90 live-motion anim-cloud-live"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/50 via-sky-mist/30 to-paper/92" />
      </div>

      <CoverLanterns />

      <div className="relative z-10 w-full max-w-md mx-auto px-6 py-9 flex flex-col items-center justify-between min-h-screen text-center">
        <div className="pt-4 space-y-2">
          <p className="font-arabic text-2xl sm:text-3xl text-blue-deep font-bold">
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-star-gold/70" />
            <p className="text-[11px] uppercase tracking-[0.28em] text-blue-main font-bold">
              Walimatul Khitan
            </p>
            <span className="h-px w-7 bg-star-gold/70" />
          </div>
        </div>

        <div className="my-auto py-3 space-y-3 w-full">
          <div className="w-64 sm:w-72 mx-auto live-motion anim-mosque-live">
            <Image
              src={mosque}
              alt="Ilustrasi masjid putih biru"
              className="w-full h-auto art-blend soft-mask"
            />
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-blue-deep leading-tight tracking-tight">
              Abicandra
              <br />
              Raqila Putra
            </h1>
            <p className="text-xs sm:text-sm text-ink-blue/80 font-medium leading-relaxed">
              Putra dari Bapak{' '}
              <span className="text-blue-deep font-bold">{EVENT.fatherName}</span>
              <br />
              &amp; Ibu <span className="text-blue-deep font-bold">{EVENT.motherName}</span>
            </p>
          </div>

          <div className="pt-1">
            <span className="date-ribbon text-[11px] font-bold tracking-[0.14em] uppercase text-blue-deep">
              <span>{EVENT.dayShort}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-star-gold" />
              <span>{EVENT.dateRibbon}</span>
            </span>
          </div>
        </div>

        <div className="w-full pb-4 sm:pb-6 space-y-4">
          <div className="stationery-card rounded-2xl px-6 py-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-blue-main font-bold">
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className="font-display text-xl sm:text-2xl text-blue-deep font-bold mt-1.5">
              {guest.nama}
            </p>
            {guest.jabatan && guest.jabatan !== '-' && (
              <p className="text-[11px] text-blue-main/85 font-medium mt-0.5">{guest.jabatan}</p>
            )}
            <p className="text-[10px] text-ink-blue/55 mt-1.5">
              Mohon maaf apabila ada kesalahan penulisan nama &amp; gelar
            </p>
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="btn-blue pulse-soft inline-flex items-center justify-center gap-2.5 px-9 py-3.5 rounded-full font-display font-semibold text-sm tracking-wide cursor-pointer"
          >
            <MailOpen className="w-4 h-4" aria-hidden="true" />
            <span>Buka Undangan</span>
          </button>
        </div>
      </div>
    </section>
  )
}
