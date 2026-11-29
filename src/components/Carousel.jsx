import { Children, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/* Padding track, supaya bayangan kartu tidak terpotong overflow. Harus sama dengan p-4 di bawah. */
const PAD = 16

/**
 * Carousel berbasis CSS scroll-snap.
 *
 * ponytail: tanpa library. Geser, snap, dan momentum sudah dikerjakan browser,
 * termasuk swipe di layar sentuh dan tombol panah saat track difokuskan.
 * JavaScript di sini hanya untuk tombol prev/next dan penanda posisi.
 * Butuh autoplay atau loop tak berujung? Baru saat itu pasang embla.
 */
export default function Carousel({ label, children, className, slideClassName }) {
  const track = useRef(null)
  const [index, setIndex] = useState(0)
  const [atEnd, setAtEnd] = useState(false)
  const slides = Children.toArray(children)

  useEffect(() => {
    const el = track.current
    if (!el) return

    const sync = () => {
      const kids = Array.from(el.children)
      const dist = (k) => Math.abs(k.offsetLeft - PAD - el.scrollLeft)
      setIndex(kids.reduce((best, k, i) => (dist(k) < dist(kids[best]) ? i : best), 0))
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
    }

    sync()
    el.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      el.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [slides.length])

  const go = (i) => {
    const el = track.current
    const target = el?.children[Math.max(0, Math.min(slides.length - 1, i))]
    if (target) el.scrollTo({ left: target.offsetLeft - PAD })
  }

  const arrow =
    'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-rule bg-card text-ink shadow-soft transition duration-200 hover:border-ultra hover:text-ultra disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-rule disabled:hover:text-ink'

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={className}>
      <div
        ref={track}
        tabIndex={0}
        className="no-scrollbar relative -m-4 flex snap-x snap-mandatory scroll-pl-4 gap-4 overflow-x-auto scroll-smooth p-4 motion-reduce:scroll-auto"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className={cn('shrink-0 snap-start', slideClassName)}
          >
            {slide}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div aria-hidden="true" className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i === index ? 'w-6 bg-ultra' : 'w-1.5 bg-rule',
              )}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="mr-2 font-mono text-xs tabular-nums text-faint">
            {index + 1} / {slides.length}
          </span>
          <button type="button" aria-label="Previous slide" disabled={index === 0} onClick={() => go(index - 1)} className={arrow}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next slide" disabled={atEnd} onClick={() => go(index + 1)} className={arrow}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
