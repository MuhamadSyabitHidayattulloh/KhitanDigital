'use client'

import { ArrowUp, Star } from 'lucide-react'

export function ClosingSection({ onReopen }: { onReopen: () => void }) {
  return (
    <section
      id="penutup"
      className="relative text-center text-paper overflow-hidden reveal reveal-stagger"
      style={{ background: 'linear-gradient(180deg, #DCEEFF 0%, #6DA8F4 22%, #1E64D8 56%, #0F3570 100%)' }}
    >
      <svg
        className="w-full h-14 sm:h-16 block -mt-px opacity-55 live-motion anim-cloud-live"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#DCEEFF"
          d="M0,0 L1440,0 L1440,36 C1160,110 900,105 700,58 C500,12 240,22 0,74 Z"
        />
      </svg>

      <div
        className="absolute right-6 bottom-10 opacity-15 pointer-events-none live-motion anim-crescent-live"
        aria-hidden="true"
      >
        <svg className="w-32 h-32 text-paper" viewBox="0 0 64 64" fill="currentColor">
          <path d="M38 10a20 20 0 1 0 17 30.2A16 16 0 1 1 38 10z" />
        </svg>
      </div>

      <div className="relative z-10 px-6 pt-8 pb-16 space-y-4 stagger-item">
        <p className="font-arabic text-2xl sm:text-3xl text-gold-soft leading-relaxed">
          جَزَاكُمُ اللَّهُ خَيْرًا كَثِيرًا
        </p>
        <p className="text-sm text-sky-glow leading-relaxed max-w-sm mx-auto">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan
          hadir untuk memberikan doa restu kepada putra kami.
        </p>
        <div className="flex items-center justify-center gap-3 py-1">
          <span className="h-px w-8 bg-gold-soft/50" />
          <Star className="w-3.5 h-3.5 fill-gold-soft text-gold-soft" aria-hidden="true" />
          <span className="h-px w-8 bg-gold-soft/50" />
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-gold-soft font-semibold">
          Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
        </p>
        <div className="pt-3 space-y-1">
          <p className="text-xs text-sky-glow/80">Kami yang berbahagia,</p>
          <p className="font-display text-xl sm:text-2xl font-bold text-paper">
            Keluarga Rino Bayuaji &amp; Endah Sekar Ningrum
          </p>
        </div>
        <button
          id="reopen-cover-btn"
          type="button"
          onClick={onReopen}
          className="mt-4 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-paper text-blue-deep hover:bg-sky-mist text-xs font-bold shadow transition cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5 text-blue-main" aria-hidden="true" />
          <span>Kembali ke Pembuka</span>
        </button>
      </div>
    </section>
  )
}
