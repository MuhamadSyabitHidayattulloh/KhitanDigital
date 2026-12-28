import { Star } from 'lucide-react'
import Image from 'next/image'
import abicandra from '@/public/images/invitation/abicandra.jpg'

export function ProfileSection() {
  return (
    <section
      id="profil"
      className="relative paper-texture text-center reveal reveal-stagger overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #FFFFFF 0%, #EEF6FF 38%, #EDF5FF 76%, #FFFFFF 100%)',
      }}
    >
      <div className="photo-gradient-wrap anim-zoom-soft d-1">
        <Image
          src={abicandra}
          alt="Abicandra Raqila Putra"
          className="w-full max-h-[540px] object-cover object-top block"
        />
      </div>

      <div className="relative z-10 px-7 -mt-14 pb-12 space-y-4 stagger-item">
        <div className="space-y-1.5">
          <h3 className="font-display text-3xl sm:text-4xl font-bold text-blue-deep leading-tight drop-shadow-sm">
            Abicandra Raqila Putra
          </h3>
          <div className="flex items-center justify-center gap-3 pt-0.5">
            <span className="h-px w-10 bg-star-gold/70" />
            <Star className="w-3.5 h-3.5 fill-star-gold text-star-gold" aria-hidden="true" />
            <span className="h-px w-10 bg-star-gold/70" />
          </div>
        </div>

        <div className="space-y-0.5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-blue-main font-bold">
            Putra dari
          </p>
          <p className="text-base font-semibold text-ink-blue leading-relaxed">
            Bapak Rino Bayuaji
            <br />
            <span className="text-blue-main font-display text-lg">&amp;</span>
            <br />
            Ibu Endah Sekar Ningrum
          </p>
        </div>

        <div className="pt-3 max-w-sm mx-auto">
          <div className="border-y border-sky-soft/90 py-4 px-3 bg-paper/55 backdrop-blur-sm anim-rise-tilt d-3">
            <p className="font-arabic text-xl text-blue-deep leading-loose" dir="rtl">
              رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ
            </p>
            <p className="text-xs italic text-ink-blue/75 leading-relaxed mt-1">
              &ldquo;Ya Tuhanku, anugerahkanlah kepadaku (seorang anak) yang termasuk orang-orang
              yang saleh.&rdquo;
            </p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-blue-main font-bold mt-1.5">
              QS. As-Saffat : 100
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
