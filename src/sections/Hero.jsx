import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUpRight, Check, Layers, Route, Timer, Users } from 'lucide-react'
import { profile, totalWorks, phases, publikasi, strengths } from '@/data'
import { Card } from '@/components/ui/card'
import HeroBlobs from '@/components/HeroBlobs'
import Photo from '@/components/Photo'
import { cn } from '@/lib/utils'

/* Arc diturunkan dari phases, bukan ditulis ulang.
   Dibalik ke urutan maju karena timeline dibaca kiri ke kanan. */
const arc = [...phases].reverse().map((p) => p.short)

/* Urutan mengikuti urutan strengths di data.js. */
const strengthIcons = [Timer, Layers, Route, Users]

const facts = [
  ['Role', `${profile.peran}, ${profile.perusahaan}`],
  ['Based in', profile.lokasi],
  ['Trained in', `${profile.jurusan}, ITS`],
  ['Working on', phases[0].short.label],
]

/* Empat angka jangkar di dasar hero. "4 h" adalah demo multimodal di katalog. */
const stats = [
  [profile.pengalaman.split(' ')[0], 'years'],
  [totalWorks, 'works'],
  [publikasi.length, 'papers'],
  ['4 h', 'fastest delivery'],
]

/** Kartu profil: identitas dan fakta singkat. */
function ProfileCard() {
  return (
    <Card className="p-6 text-left md:p-8">
      <div className="flex items-center gap-5">
        {/* ponytail: orb jadi avatar selama belum ada foto. Punya foto?
            Ganti div ini dengan <img> bulat berukuran sama. */}
        <div className="h-20 w-20 shrink-0">
          <HeroBlobs />
        </div>
        <div>
          <p className="m-0 font-display text-2xl font-semibold tracking-tight text-ink">
            {profile.nama}
          </p>
          <p className="m-0 text-sm text-muted">AI Systems Engineer</p>
        </div>
      </div>

      <dl className="mb-0 mt-6 divide-y divide-rule-soft border-t border-rule-soft">
        {facts.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 py-3">
            <dt className="shrink-0 text-sm text-faint">{k}</dt>
            <dd className="m-0 text-right text-sm font-medium text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}

export default function Hero() {
  const reduced = useReducedMotion()
  const rise = (delay = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <header className="pb-16 md:pb-24">
      {/* Hero sinematik, penuh dari tepi ke tepi dan setinggi layar. Margin negatif
          menariknya ke bawah navbar. Lapisannya dari belakang: gambar yang
          mendekat pelan (kenburns), veil dengan vignette, butiran film (grain),
          lalu teks di sepertiga bawah seperti judul pembuka film. */}
      <div className="grain relative isolate -mt-16 flex min-h-svh flex-col overflow-hidden bg-[#020b14] text-white">
        <Photo
          id="hero"
          priority
          className="kenburns absolute inset-0 -z-20 h-full w-full object-[55%_center]"
        />
        <span aria-hidden="true" className="hero-veil absolute inset-0 -z-10" />

        <motion.div
          {...rise()}
          className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-10 pt-28 md:px-8 md:pb-12 md:pt-32"
        >
          <p className="m-0 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-white/80">
            <span aria-hidden="true" className="h-px w-10 bg-cyan-300" />
            {profile.nama} · {profile.peran}
          </p>

          <h1 className="mt-6 max-w-[13ch] text-[clamp(40px,5.8vw,80px)] font-semibold leading-[1]">
            I ship the <span className="text-grad-light">whole AI system</span>, not just the
            model.
          </h1>

          <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-white/85 md:text-lg">
            From acoustic signal to shipped product.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#karya"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 text-[17px] font-medium text-sky-700 no-underline shadow-[0_14px_30px_-12px_rgb(2_6_23/0.7)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              View {totalWorks} works <ArrowUpRight size={20} aria-hidden="true" />
            </a>
            <a
              href="#posisi"
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-[15px] font-medium text-white no-underline ring-1 ring-white/35 transition-colors duration-200 hover:bg-white/10"
            >
              <ArrowDown size={16} aria-hidden="true" /> See what I build
            </a>
          </div>
        </motion.div>

        <motion.div {...rise(0.35)} className="mx-auto w-full max-w-6xl px-5 pb-8 md:px-8 md:pb-12">
          <dl className="m-0 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/20 pt-6 md:grid-cols-4">
            {stats.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse gap-1.5">
                <dt className="text-sm leading-snug text-white/70">{label}</dt>
                <dd className="m-0 font-display text-3xl font-semibold leading-none tabular-nums text-white md:text-4xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          {...rise(0.3)}
          className="mt-14 grid items-start gap-10 md:mt-20 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14"
        >
          <ProfileCard />

          <div>
            <p className="eyebrow m-0 text-ultra">What I bring</p>
            <h2 className="mt-3 max-w-xl text-[clamp(26px,3.4vw,38px)] font-semibold leading-tight">
              Four strengths, each one <span className="text-grad">backed by a shipped work</span>.
            </h2>
            <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {strengths.map((s, i) => {
                const Icon = strengthIcons[i % strengthIcons.length]
                return (
                  <div key={s.judul} className="rule-grad border-t-2 pt-5">
                    <Icon size={24} strokeWidth={1.75} aria-hidden="true" className="text-ultra" />
                    <h3 className="mt-3 text-[17px] font-semibold">{s.judul}</h3>
                    <p className="mb-0 mt-1 text-[15px] leading-relaxed text-muted">{s.isi}</p>
                    {/* Bukti dari katalog, supaya kelebihan ini bukan sekadar klaim. */}
                    <p className="mb-0 mt-3 flex items-start gap-2 text-sm font-medium text-ink">
                      <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-ultra" />
                      {s.bukti}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>

        <Card className="mt-12 p-6 md:mt-16">
          <ol className="m-0 grid list-none gap-5 p-0 sm:grid-cols-5 sm:gap-0">
            {arc.map((a, i) => {
              const now = i === arc.length - 1
              return (
                <li key={a.tahun} className="flex gap-4 sm:block">
                  {/* Titik dan rel di tiap langkah. Di sm ke atas potongan relnya
                      menyambung jadi satu garis waktu utuh. */}
                  <span aria-hidden="true" className="flex items-center pt-2 sm:mb-4 sm:pt-0">
                    <span
                      className={cn(
                        'h-3 w-3 shrink-0 rounded-full',
                        now ? 'bg-ultra ring-4 ring-ultra-soft' : 'border-2 border-ultra bg-card',
                      )}
                    />
                    <span className="hidden h-0.5 flex-1 bg-rule sm:block" />
                  </span>
                  <span className="block sm:pr-4">
                    <span className="flex items-center gap-2">
                      <span className="font-display text-xl font-semibold tracking-tight tabular-nums text-ink">
                        {a.tahun}
                      </span>
                      {now && (
                        <span className="rounded-full bg-ultra-soft px-2 py-0.5 text-xs font-semibold text-ultra">
                          Now
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted">{a.label}</span>
                  </span>
                </li>
              )
            })}
          </ol>
        </Card>
      </div>
    </header>
  )
}
