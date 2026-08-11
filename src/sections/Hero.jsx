import { motion, useReducedMotion } from 'motion/react'
import { profile, totalWorks, phases } from '@/data'
import { useScrollParallax } from '@/hooks/useParallax'
import { Button } from '@/components/ui/button'
import Highlight from '@/components/Highlight'
import HeroHub from '@/sections/HeroHub'

/* Arc diturunkan dari phases, bukan ditulis ulang.
   Dibalik ke urutan maju karena timeline dibaca kiri ke kanan. */
const arc = [...phases].reverse().map((p) => p.short)

export default function Hero() {
  const reduced = useReducedMotion()

  const headline = useScrollParallax({ shift: -34 })
  const arcRow = useScrollParallax({ shift: -150 })

  return (
    <header className="relative pb-14 pt-12 text-center md:pb-24 md:pt-24">
      {/* Parallax dipasang di pembungkus, bukan di motion.div itu sendiri.
          Keduanya menulis properti transform, jadi kalau ditumpuk pada satu
          elemen, Motion akan menimpa geseran scroll begitu animasi masuknya
          selesai dan menetapkan transform none. */}
      <div ref={headline}>
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="mx-auto max-w-[64rem]"
      >
        <p className="mb-5 flex items-center justify-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-ultra">
          <span aria-hidden="true" className="h-px w-6 bg-ultra" />
          {profile.peran}, {profile.perusahaan}
          <span aria-hidden="true" className="h-px w-6 bg-ultra" />
        </p>

        <h1 className="mx-auto max-w-[18ch] text-[clamp(38px,6.6vw,76px)] font-bold leading-[1.04] tracking-[-0.04em]">
          The model is the start.
          <br />
          The <span className="text-ultra">system</span> is the work.
        </h1>

        <p className="mx-auto mt-6 max-w-[58ch] text-lg leading-relaxed text-muted md:text-xl">
          Five years raising the same problem one layer at a time: acoustic signal, model, service,
          agent, product. Every move happened because I{' '}
          <Highlight className="text-ink">found the limit of the previous approach</Highlight>, not
          because the trend had changed.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="solid" size="lg">
            <a href="#karya">View {totalWorks} works</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="#cara-kerja">How I work</a>
          </Button>
        </div>
      </motion.div>
      </div>

      <HeroHub />

      <div
        ref={arcRow}
        className="mt-10 grid gap-px border border-rule bg-rule text-left sm:grid-cols-2 lg:grid-cols-5 md:mt-14"
      >
        {arc.map((a, i) => {
          const now = i === arc.length - 1
          return (
            <div key={a.tahun} className="flex flex-col gap-2.5 bg-card px-4 py-5">
              {/* Titik dan rel di tiap sel. Karena sel bersebelahan dengan celah 1px,
                  potongan relnya menyambung jadi satu garis waktu utuh. */}
              <span aria-hidden="true" className="flex items-center gap-2">
                <span
                  className={
                    now
                      ? 'h-2 w-2 rounded-full border-2 border-ultra bg-card'
                      : 'h-1.5 w-1.5 rounded-full bg-ultra'
                  }
                />
                <span className="h-px flex-1 bg-rule" />
              </span>
              <span className="font-mono text-2xl leading-none text-ultra">{a.tahun}</span>
              <span className="font-mono text-xs uppercase leading-snug tracking-[0.16em] text-muted">
                {a.label}
              </span>
            </div>
          )
        })}
      </div>
    </header>
  )
}
