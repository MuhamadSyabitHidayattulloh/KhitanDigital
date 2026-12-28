import Image from 'next/image'
import cloudsMoons from '@/public/images/invitation/clouds-moons.jpg'
import floralDivider from '@/public/images/invitation/floral-divider.jpg'
import mosque from '@/public/images/invitation/mosque.jpg'
import { EVENT } from '@/lib/invitation'
import { Countdown } from './countdown'
import { BerandaLanterns } from './lanterns'

export function BerandaSection() {
  return (
    <section
      id="beranda"
      className="relative px-6 pt-12 pb-2 text-center overflow-hidden reveal reveal-stagger"
      style={{ background: 'linear-gradient(180deg, #E8F4FF 0%, #F5FAFF 52%, #FFFFFF 100%)' }}
    >
      <Image
        src={cloudsMoons}
        alt=""
        className="absolute top-0 left-0 w-full h-auto art-blend seam-fade-both opacity-85 pointer-events-none select-none live-motion anim-cloud-live"
      />
      <BerandaLanterns />

      <div className="relative z-10 space-y-1.5 pt-2 stagger-item">
        <p className="font-arabic text-2xl text-blue-deep font-bold">
          السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ
        </p>
        <p className="text-[10px] uppercase tracking-[0.3em] text-blue-main font-bold">
          Walimatul Khitan
        </p>
      </div>

      <div className="relative z-10 max-w-[270px] mx-auto my-3 anim-pop d-2">
        <div className="live-motion anim-mosque-live">
          <Image
            src={mosque}
            alt="Ilustrasi Masjid dan Balon"
            className="w-full h-auto art-blend soft-mask"
          />
        </div>
      </div>

      <div className="relative z-10 space-y-2 mb-7 stagger-item">
        <p className="text-xs text-ink-blue/75 tracking-wide">
          Dengan memohon rahmat &amp; ridho Allah SWT
        </p>
        <h2 className="font-display text-4xl font-bold text-blue-deep leading-[1.12] tracking-tight">
          Abicandra
          <br />
          Raqila Putra
        </h2>
        <div className="pt-1.5">
          <span className="date-ribbon text-[11px] font-bold tracking-[0.14em] uppercase text-blue-deep">
            <span>{EVENT.dayShort}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-star-gold" />
            <span>{EVENT.dateShort}</span>
          </span>
        </div>
        <p className="text-xs text-ink-blue/65 font-medium pt-0.5">
          {EVENT.venue} &bull; Kemayoran, Jakarta Pusat
        </p>
      </div>

      <div className="relative z-10 stagger-item pt-2">
        <Countdown targetIso={EVENT.startIso} />
      </div>

      <div className="relative z-30 mt-5 mb-2 -mx-6 px-2">
        <Image
          src={floralDivider}
          alt=""
          className="w-full h-auto art-blend seam-fade-top opacity-95 live-motion anim-breeze-live"
        />
      </div>
    </section>
  )
}
