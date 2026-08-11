import { useEffect, useRef } from 'react'

/* Tiga cincin dengan jeda berbeda. Itu yang membuat satu klik terbaca sebagai
   tetesan air, bukan satu lingkaran yang sekadar membesar. */
const RINGS = [
  { delay: 0, scale: 11, duration: 720, alpha: 0.5 },
  { delay: 110, scale: 8.5, duration: 820, alpha: 0.34 },
  { delay: 220, scale: 6, duration: 880, alpha: 0.22 },
]

/* Padanan easeOutExpo. */
const OUT_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)'

/**
 * ponytail: memakai Web Animations API bawaan, bukan library animasi.
 * Transform dan opacity adalah dua properti yang bisa dijalankan compositor
 * tanpa melibatkan main thread, dan itu persis yang dipakai di sini. Fill both
 * dipakai supaya cincin yang menunggu jedanya tetap memegang skala nol,
 * bukan berkedip pada ukuran penuh lebih dulu.
 */
function pop(el, frames, options) {
  const anim = el.animate(frames, { easing: OUT_EXPO, fill: 'both', ...options })
  anim.onfinish = () => el.remove()
  anim.oncancel = () => el.remove()
}

/**
 * Riak saat klik. Dipakai juga di layar sentuh sebagai umpan balik tap,
 * jadi tidak dibatasi pointer: fine seperti reticle.
 *
 * ponytail: elemen ring dibuat saat dibutuhkan lalu dihapus di onComplete.
 * Tidak ada pool, tidak ada state React, jadi klik beruntun tidak memicu render ulang.
 */
export default function ClickRipple() {
  const host = useRef(null)

  useEffect(() => {
    const node = host.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onDown = (e) => {
      // Titik jatuh: inti kecil yang memudar cepat.
      const drop = document.createElement('span')
      drop.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:9999px;background:var(--ultra);will-change:transform,opacity`
      node.appendChild(drop)
      pop(
        drop,
        [
          { transform: 'scale(0.4)', opacity: 0.45 },
          { transform: 'scale(2.6)', opacity: 0 },
        ],
        { duration: 460 },
      )

      RINGS.forEach((r) => {
        const ring = document.createElement('span')
        ring.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:9999px;border:1px solid var(--ultra);will-change:transform,opacity`
        node.appendChild(ring)
        pop(
          ring,
          [
            { transform: 'scale(0)', opacity: r.alpha },
            { transform: `scale(${r.scale})`, opacity: 0 },
          ],
          { duration: r.duration, delay: r.delay },
        )
      })
    }

    window.addEventListener('pointerdown', onDown, { passive: true })
    return () => window.removeEventListener('pointerdown', onDown)
  }, [])

  return <div ref={host} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40" />
}
