import { useEffect, useRef, useState } from 'react'

/**
 * Reticle kursor bergaya alat ukur: dua garis bidik plus pembacaan koordinat.
 * Bahasa visualnya sama dengan graticule di latar, jadi kursor terasa bagian dari instrumen.
 *
 * ponytail: pakai requestAnimationFrame dan lerp, bukan library animasi.
 * Tracking per frame memang ranahnya rAF, dan ini menghindari satu animasi baru tiap gerakan mouse.
 */
export default function CursorReticle() {
  const vLine = useRef(null)
  const hLine = useRef(null)
  const box = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [over, setOver] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return
    setEnabled(true)
  }, [])

  useEffect(() => {
    if (!enabled) return

    // target = posisi mouse sebenarnya, pos = posisi terinterpolasi yang digambar
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const pos = { ...target }
    let raf = 0
    let readout = ''

    // pointermove hanya menyimpan koordinat. Tidak ada kerja DOM di sini,
    // karena handler ini bisa terpanggil ratusan kali per detik.
    const onMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY
    }

    // Uji hover dipindah ke pointerover, yang hanya menyala saat kursor benar
    // benar berpindah elemen, bukan tiap piksel pergerakan. SetState pun hanya
    // dipanggil ketika nilainya berubah, jadi React keluar dari jalur panas.
    const onOver = (e) => {
      const hot = Boolean(e.target.closest?.('a, button'))
      setOver((prev) => (prev === hot ? prev : hot))
    }
    const onLeave = () => setOver(false)

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.18
      pos.y += (target.y - pos.y) * 0.18

      if (vLine.current) vLine.current.style.transform = `translate3d(${pos.x}px,0,0)`
      if (hLine.current) hLine.current.style.transform = `translate3d(0,${pos.y}px,0)`
      if (box.current) {
        box.current.style.transform = `translate3d(${pos.x + 16}px,${pos.y + 16}px,0)`
        // Teks hanya ditulis ulang saat angkanya berubah. Menulis textContent
        // tiap frame memaksa layout teks walau isinya sama persis.
        const next = `${Math.round(target.x)}, ${Math.round(target.y)}`
        if (next !== readout) {
          readout = next
          box.current.textContent = next
        }
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  const base = 'pointer-events-none fixed left-0 top-0 bg-ultra transition-opacity duration-300'
  const alpha = over ? 'opacity-55' : 'opacity-25'

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40">
      <div ref={vLine} className={`${base} h-full w-px ${alpha}`} style={{ willChange: 'transform' }} />
      <div ref={hLine} className={`${base} h-px w-full ${alpha}`} style={{ willChange: 'transform' }} />
      <div
        ref={box}
        className={`pointer-events-none fixed left-0 top-0 border px-1.5 py-0.5 font-mono text-xs tabular-nums tracking-wider transition-colors duration-300 ${
          over ? 'border-ultra bg-ultra text-paper' : 'border-rule bg-card text-faint'
        }`}
        style={{ willChange: 'transform' }}
      />
    </div>
  )
}
