import { useEffect, useRef, useState } from 'react'

const N = 10

/**
 * Jejak air yang mengikuti kursor.
 *
 * Cara kerjanya: rantai titik, tiap titik mengejar titik di depannya dengan lerp.
 * Lingkaran yang bertumpuk dilewatkan satu blur CSS sehingga tepinya melebur
 * jadi satu massa, bukan sepuluh lingkaran terpisah.
 *
 * ponytail: dulu ini memakai rantai filter SVG empat tahap, feGaussianBlur lalu
 * feColorMatrix lalu feTurbulence lalu feDisplacementMap. Karena filternya
 * menempel pada elemen fixed inset-0, seluruh viewport dihitung ulang tiap frame
 * selama kursor bergerak, dan dua tahap terakhir itu jalur lambat. Satu blur CSS
 * adalah satu lintasan GPU, dan pada opacity 16 persen selisih visualnya tidak
 * terbaca. Kalau riak tepi itu suatu saat benar benar dibutuhkan, kembalikan
 * feDisplacementMap tapi kurung filternya pada kotak kecil di sekitar kursor,
 * jangan pada seluruh layar.
 */
export default function WaterTrail() {
  const host = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (fine && !reduced) setEnabled(true)
  }, [])

  useEffect(() => {
    if (!enabled || !host.current) return

    const dots = Array.from(host.current.querySelectorAll('[data-dot]'))
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const pts = dots.map(() => ({ ...mouse }))
    let raf = 0

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const tick = () => {
      pts.forEach((p, i) => {
        const t = i === 0 ? mouse : pts[i - 1]
        // Titik terdepan paling responsif, sisanya menyusul sehingga ekornya melar.
        const k = i === 0 ? 0.34 : 0.32
        p.x += (t.x - p.x) * k
        p.y += (t.y - p.y) * k
        dots[i].style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-50%)`
      })
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={host}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 opacity-[0.16]"
      style={{ filter: 'blur(7px)' }}
    >
      {Array.from({ length: N }).map((_, i) => {
        const size = 30 - i * 2.4
        return (
          <span
            key={i}
            data-dot
            className="absolute left-0 top-0 rounded-full bg-ultra"
            style={{ width: `${size}px`, height: `${size}px`, willChange: 'transform' }}
          />
        )
      })}
    </div>
  )
}
