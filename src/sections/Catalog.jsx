import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, PencilRuler, Target } from 'lucide-react'
import { eras, filters, typeLabels, totalWorks } from '@/data'
import { observeReveals } from '@/hooks/useReveal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Carousel from '@/components/Carousel'
import Highlight from '@/components/Highlight'
import { SectionHead } from '@/components/SectionHead'
import { cn } from '@/lib/utils'

/** Jumlah kartu per era sebelum tombol "Show all". Dua baris di grid tiga kolom. */
const LIMIT = 6

const pad = (n) => String(n).padStart(2, '0')

function WorkCard({ item }) {
  return (
    <article className="flex h-full flex-col glass rounded-[22px] p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-lift">
      <div className="mb-3 flex items-center justify-between gap-2">
        <Badge type={item.type}>{typeLabels[item.type]}</Badge>
        <span className="font-mono text-xs tabular-nums text-faint">{pad(item.n)}</span>
      </div>
      <h4 className="text-base font-semibold leading-snug tracking-[-0.015em]">{item.title}</h4>
      <p className="mb-0 mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
      {(item.ms || item.ai) && (
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {item.ms && (
            <Badge tone="accent">
              <Target size={12} aria-hidden="true" />
              {item.ms}
            </Badge>
          )}
          {/* Ditulis terbuka, bukan disembunyikan. Halaman ini punya seksi
              tersendiri tentang cara bekerja dengan AI, jadi menandai karyanya
              membuat klaim itu terbukti alih alih sekadar dinyatakan. */}
          {item.ai && (
            <span className="inline-flex items-center gap-1 rounded-full border border-rule px-2.5 py-1 text-xs font-medium text-muted">
              <PencilRuler size={12} aria-hidden="true" />
              Built with {item.ai}
            </span>
          )}
        </div>
      )}
    </article>
  )
}

/** Kartu carousel: pencapaian terukur jadi jangkar, judul karyanya menyusul. */
function MilestoneCard({ item, era }) {
  return (
    <article className="flex h-full flex-col glass rounded-[22px] p-6">
      <Badge type={item.type} className="self-start">
        {typeLabels[item.type]}
      </Badge>
      <p className="mb-0 mt-5 font-display text-grad text-2xl font-semibold leading-tight tracking-tight">
        {item.ms}
      </p>
      <h4 className="mt-3 text-base font-semibold leading-snug">{item.title}</h4>
      <p className="mb-0 mt-auto pt-5 font-mono text-xs text-faint">{era}</p>
    </article>
  )
}

export default function Catalog() {
  const [fType, setFType] = useState('all')
  const [expanded, setExpanded] = useState({})
  const listRef = useRef(null)

  // Nomor urut dihitung sekali dari data penuh, supaya filter tidak menomori ulang.
  const numbered = useMemo(() => {
    let n = 0
    return eras.map((era) => ({
      ...era,
      items: era.items.map((it) => ({ ...it, n: ++n })),
    }))
  }, [])

  // Diturunkan dari data, bukan dikurasi: setiap karya yang punya angka terukur.
  const milestones = useMemo(
    () => numbered.flatMap((era) => era.items.filter((it) => it.ms).map((it) => ({ it, era: era.label }))),
    [numbered],
  )

  const counts = useMemo(() => {
    const c = { all: totalWorks }
    eras.forEach((e) => e.items.forEach((it) => (c[it.type] = (c[it.type] || 0) + 1)))
    return c
  }, [])

  const visible = useMemo(
    () =>
      numbered
        .map((era) => ({
          ...era,
          items: era.items.filter((it) => fType === 'all' || it.type === fType),
        }))
        .filter((era) => era.items.length > 0),
    [numbered, fType],
  )

  const shown = visible.reduce((n, e) => n + e.items.length, 0)

  /* Satu observer bersama untuk seluruh kartu, bukan satu per kartu.
     Dijalankan ulang saat filter atau era dibuka karena kartunya memang berganti. */
  useEffect(() => observeReveals(listRef.current), [fType, expanded])

  return (
    <section id="karya" className="py-16 md:py-24">
      <SectionHead no="02" eyebrow="Full catalog" title={<>{totalWorks} works, <span className="text-grad">not the best five</span>.</>}>
        Academic research, production services, client prototypes, products running on government
        infrastructure, and the things I build on my own time. All of it recorded{' '}
        <Highlight className="text-ink">without curation</Highlight>, including the small workers
        that were never given a name.
      </SectionHead>

      <h3 className="mb-5 text-lg font-semibold">Measured along the way</h3>
      <Carousel
        label="Works with a measured milestone"
        slideClassName="w-[78vw] max-w-[19rem] sm:w-[19rem]"
      >
        {milestones.map(({ it, era }) => (
          <MilestoneCard key={it.n} item={it} era={era} />
        ))}
      </Carousel>

      <div className="mb-3 mt-16 flex flex-wrap gap-2" role="group" aria-label="Filter works by type">
        {filters.map((f) => (
          <Button
            key={f.key}
            variant={fType === f.key ? 'solid' : 'outline'}
            aria-pressed={fType === f.key}
            onClick={() => setFType(f.key)}
          >
            {f.label}
            <span className="font-mono text-xs tabular-nums opacity-70">{counts[f.key] || 0}</span>
          </Button>
        ))}
      </div>

      <p role="status" aria-live="polite" className="mb-8 mt-0 text-sm text-muted">
        Showing <b className="font-semibold text-ultra">{shown}</b> of {totalWorks}, newest first
      </p>

      <div ref={listRef} className="space-y-12">
        {visible.map((era) => {
          // Batas hanya berlaku di tampilan penuh. Saat difilter, hasilnya
          // sudah sedikit dan pembaca memang ingin melihat semuanya.
          const collapsible = fType === 'all' && era.items.length > LIMIT
          const open = !collapsible || !!expanded[era.id]
          const items = open ? era.items : era.items.slice(0, LIMIT)

          return (
            <div key={era.id}>
              <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-xl font-semibold">{era.label}</h3>
                <span className="rounded-full bg-ultra-soft px-2.5 py-0.5 font-mono text-xs tabular-nums text-ultra">
                  {era.items.length}
                </span>
                <span className="text-sm text-muted">{era.sub}</span>
                <span aria-hidden="true" className="hidden h-px min-w-8 flex-1 bg-rule md:block" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((it) => (
                  <div key={it.n} className="reveal">
                    <WorkCard item={it} />
                  </div>
                ))}
              </div>

              {collapsible && (
                <div className="mt-5 flex justify-center">
                  <Button
                    variant="ghost"
                    aria-expanded={open}
                    onClick={() => setExpanded((s) => ({ ...s, [era.id]: !s[era.id] }))}
                  >
                    {open ? 'Show fewer' : `Show all ${era.items.length}`}
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={cn('transition-transform duration-200', open && 'rotate-180')}
                    />
                  </Button>
                </div>
              )}
            </div>
          )
        })}
        {shown === 0 && <p className="py-10 text-center text-muted">No works match that filter.</p>}
      </div>
    </section>
  )
}
