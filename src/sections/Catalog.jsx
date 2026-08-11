import { useEffect, useMemo, useRef, useState } from 'react'
import { eras, filters, typeLabels, totalWorks } from '@/data'
import { observeReveals } from '@/hooks/useReveal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Highlight from '@/components/Highlight'
import { Eyebrow, Divider } from '@/components/SectionHead'

function Row({ index, item }) {
  return (
    <div className="grid grid-cols-[40px_1fr] items-baseline gap-x-4 gap-y-2 border-b border-rule-soft border-l-2 border-l-transparent py-5 pl-2.5 pr-1 transition-colors hover:border-l-ultra hover:bg-card md:grid-cols-[52px_1.05fr_1.35fr_112px] md:gap-x-6">
      <div className="font-mono text-xs tabular-nums text-faint">
        {String(index).padStart(2, '0')}
      </div>
      <div className="font-display text-lg font-medium leading-snug tracking-[-0.012em]">
        {item.title}
      </div>
      <div className="col-start-2 text-base leading-relaxed text-muted md:col-start-3">
        {item.desc}
        {item.ms && (
          <>
            {' '}
            <Highlight className="font-mono text-sm text-ink">{item.ms}</Highlight>
          </>
        )}
      </div>
      <div className="col-start-2 mt-1 flex flex-wrap items-center gap-2 md:col-start-4 md:mt-0 md:flex-col md:items-start">
        <Badge type={item.type}>{typeLabels[item.type]}</Badge>
        {/* Ditulis terbuka, bukan disembunyikan. Halaman ini punya seksi
            tersendiri tentang cara bekerja dengan AI, jadi menandai karyanya
            membuat klaim itu terbukti alih alih sekadar dinyatakan. */}
        {item.ai && (
          <span className="font-mono text-xs tracking-[0.06em] text-faint">+ {item.ai}</span>
        )}
      </div>
    </div>
  )
}

export default function Catalog() {
  const [fType, setFType] = useState('all')
  const listRef = useRef(null)

  // Nomor urut dihitung sekali dari data penuh, supaya filter tidak menomori ulang.
  const numbered = useMemo(() => {
    let n = 0
    return eras.map((era) => ({
      ...era,
      items: era.items.map((it) => ({ ...it, n: ++n })),
    }))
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

  /* Satu observer bersama untuk seluruh baris, bukan satu per baris.
     Dijalankan ulang saat filter berubah karena barisnya memang diganti. */
  useEffect(() => observeReveals(listRef.current), [fType])

  return (
    <section id="karya" className="relative border-t border-rule py-16 md:py-28">
      <Divider />

      <div className="mb-9 max-w-[74ch] md:mb-14">
        <Eyebrow no="02">Full catalog</Eyebrow>
        <h2 className="mb-4 text-[clamp(29px,4.2vw,46px)]">
          {totalWorks} works, not the best five.
        </h2>
        <p className="text-lg leading-relaxed text-muted">
          Academic research, production services, client prototypes, products running on government
          infrastructure, and the things I build on my own time. All of it recorded{' '}
          <Highlight className="text-ink">without curation</Highlight>, including the small workers
          that were never given a name.
        </p>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-faint">
          Sorted newest first · Filtered by type · Eight were built with AI assistance, marked on
          their row
        </p>
      </div>

      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Filter works by type">
        {filters.map((f) => (
          <Button
            key={f.key}
            variant={fType === f.key ? 'solid' : 'outline'}
            aria-pressed={fType === f.key}
            onClick={() => setFType(f.key)}
          >
            {f.label}
          </Button>
        ))}
      </div>

      <p
        role="status"
        aria-live="polite"
        className="mb-7 font-mono text-xs uppercase tracking-[0.1em] text-muted"
      >
        Showing <b className="font-medium text-ultra">{shown}</b> of {totalWorks}
      </p>

      {/* Timeline dipasang di level era, bukan level karya.
          Enam penanda pada satu garis, bukan 69 titik. Dan karena garisnya melekat
          pada grup era, ia ikut hilang saat filter mengosongkan era itu,
          jadi tidak pernah menyiratkan kesinambungan waktu yang sudah tidak ada. */}
      <div ref={listRef} className="border-t border-ink">
        {visible.map((era) => (
          <div key={era.id} className="relative border-l border-rule pl-5 md:pl-8">
            <span
              aria-hidden="true"
              className="absolute left-[-5.5px] top-[30px] h-2.5 w-2.5 rounded-full border-2 border-ultra bg-paper"
            />
            {/* bg dibuat pekat dan backdrop-blur dilepas. Elemen sticky ini
                melintasi konten sepanjang scroll, jadi blur di belakangnya
                dihitung ulang terus menerus, padahal enam header ini nyaris
                tidak pernah menampakkan apa pun di baliknya. */}
            <div
              role="heading"
              aria-level="3"
              className="sticky top-[52px] z-[5] flex flex-wrap items-baseline gap-x-3 border-b border-rule bg-paper pb-3 pt-6 font-mono text-xs uppercase tracking-[0.18em] text-ultra"
            >
              <span>{era.label}</span>
              <span className="text-muted">{era.sub}</span>
              <span className="ml-auto tabular-nums text-faint">{era.items.length}</span>
            </div>
            {era.items.map((it) => (
              <div key={it.n} className="reveal">
                <Row index={it.n} item={it} />
              </div>
            ))}
          </div>
        ))}
        {shown === 0 && (
          <p className="px-1 py-10 font-mono text-sm text-muted">
            No works match that filter.
          </p>
        )}
      </div>
    </section>
  )
}
