import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { motion, useReducedMotion } from 'motion/react'
import HeroBlobs from '@/components/HeroBlobs'
import { eras, totalWorks, publikasi, profile } from '@/data'

/* Jalur dari tepi kartu menuju orb. Digambar di ruang persen dengan
   preserveAspectRatio none, lalu vectorEffect menjaga tebal garis tetap 1px
   berapa pun peregangannya. */
const WIRES = [
  'M31,24 H41 Q45,24 45,29 V44 Q45,50 49,50',
  'M31,76 H41 Q45,76 45,71 V56 Q45,50 49,50',
  'M69,24 H59 Q55,24 55,29 V44 Q55,50 51,50',
  'M69,76 H59 Q55,76 55,71 V56 Q55,50 51,50',
]

const NODES = [
  { x: 31, y: 24 },
  { x: 31, y: 76 },
  { x: 69, y: 24 },
  { x: 69, y: 76 },
]

function Card({ title, children }) {
  return (
    /* backdrop-blur dilepas. ParallaxField di belakang kartu ini bergerak saat
       scroll, jadi blurnya ikut dihitung ulang terus, padahal bg-card sudah
       hampir pekat. Alpha dinaikkan ke 95 persen sebagai gantinya. */
    <div className="marks border border-rule bg-card/95 p-5">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-ultra">{title}</p>
      {children}
    </div>
  )
}

/** Angka besar sebagai jangkar, keterangan singkat di bawahnya. */
function Figure({ value, unit, note }) {
  return (
    <>
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-[clamp(30px,4vw,40px)] leading-none tabular-nums text-ink">
          {value}
        </span>
        {unit && (
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{unit}</span>
        )}
      </div>
      {note && <p className="mt-3 text-sm leading-relaxed text-muted">{note}</p>}
    </>
  )
}

/** Kartu 1. Peran sekarang. */
function RoleCard() {
  return (
    <Card title="Role">
      <p className="font-display text-[clamp(19px,2.2vw,24px)] font-medium leading-tight text-ink">
        Lead AI Engineer
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Leading the AI team at {profile.perusahaan} since January 2025, from architecture through to
        delivery.
      </p>
    </Card>
  )
}

/** Kartu 2. Rentang pengalaman. */
function YearsCard() {
  return (
    <Card title="Experience">
      <Figure
        value="5"
        unit="professional years"
        note="Building AI systems end to end, from speech pipelines through to on premise deployment."
      />
    </Card>
  )
}

/** Kartu 3. Jumlah karya, dengan sebarannya per era. */
function CatalogCard() {
  const peak = Math.max(...eras.map((e) => e.items.length))
  return (
    <Card title="Catalog">
      <Figure value={totalWorks} unit="works on record" />
      <div className="mt-4 flex h-12 items-end gap-1.5">
        {[...eras].reverse().map((e) => (
          <span
            key={e.id}
            title={`${e.label}: ${e.items.length}`}
            className="flex-1 bg-ultra"
            style={{
              height: `${(e.items.length / peak) * 100}%`,
              opacity: 0.35 + (e.items.length / peak) * 0.5,
            }}
          />
        ))}
      </div>
      <p className="mt-2 font-mono text-xs tracking-[0.1em] text-faint">2018 to 2026</p>
    </Card>
  )
}

/** Kartu 4. Fondasi akademik, yang membedakannya dari lulusan informatika. */
function FoundationCard() {
  return (
    <Card title="Foundation">
      <Figure value={publikasi.length} unit="scientific publications" />
      <p className="mt-3 text-sm leading-relaxed text-muted">
        One in a Q2 journal. Trained in Engineering Physics at ITS, not computer science.
      </p>
    </Card>
  )
}

export default function HeroHub() {
  const wrap = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!wrap.current || reduced) return

    const ctx = gsap.context(() => {
      // Denyut data mengalir dari kartu menuju orb. Dibuat dengan dasharray
      // pendek yang offsetnya dijalankan, bukan dengan objek yang bergerak,
      // supaya jumlah elemen tetap dan tidak ada layout yang dihitung ulang.
      gsap.utils.toArray('[data-pulse]').forEach((path, i) => {
        const len = path.getTotalLength()
        gsap.set(path, { strokeDasharray: `${len * 0.14} ${len}`, strokeDashoffset: len * 0.14 })
        gsap.to(path, {
          strokeDashoffset: -len,
          duration: 2.6,
          repeat: -1,
          ease: 'none',
          delay: i * 0.55,
        })
      })

      gsap.from('[data-node]', {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.9,
        ease: 'back.out(2)',
        transformOrigin: 'center center',
      })
    }, wrap)

    return () => ctx.revert()
  }, [reduced])

  return (
    <div ref={wrap} className="relative mt-10 md:mt-14">
      {/* Kabel penghubung hanya di layar lebar. Di layar sempit kartunya
          menumpuk vertikal, dan garis yang dipaksakan justru menyesatkan. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      >
        {WIRES.map((d, i) => (
          <g key={i}>
            <path
              d={d}
              fill="none"
              stroke="var(--rule)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              data-pulse
              d={d}
              fill="none"
              stroke="var(--ultra)"
              strokeWidth="1.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
        {NODES.map((n, i) => (
          <circle key={i} data-node cx={n.x} cy={n.y} r="0.7" fill="var(--ultra)" />
        ))}
      </svg>

      <div className="grid items-center gap-4 lg:grid-cols-[1fr_minmax(240px,320px)_1fr] lg:gap-8">
        <div className="grid gap-4 lg:gap-14">
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <RoleCard />
          </motion.div>
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.66, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <CatalogCard />
          </motion.div>
        </div>

        <div className="order-first mx-auto aspect-square w-[62%] max-w-[320px] lg:order-none lg:w-full">
          <HeroBlobs />
        </div>

        <div className="grid gap-4 lg:gap-14">
          <motion.div
            initial={reduced ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.58, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <YearsCard />
          </motion.div>
          <motion.div
            initial={reduced ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.74, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <FoundationCard />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
