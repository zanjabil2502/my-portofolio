import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Bentuk dibaca langsung dari berkas di src/assets/svg, bukan disalin ke sini.
 * Menambah satu SVG baru di folder itu otomatis menambah bentuk ke rotasi morph.
 */
const RAW = import.meta.glob('../assets/svg/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const SHAPES = [
  ...new Set(
    Object.values(RAW)
      .map((svg) => svg.match(/\sd="(M[^"]+)"/)?.[1])
      .filter(Boolean),
  ),
]

/* Tiga lapis sepusat. Terluar paling besar dan paling samar.
   pull menentukan seberapa jauh lapis condong ke arah kursor:
   lapis terdalam paling responsif, sehingga terbaca paling dekat ke pembaca. */
const LAYERS = [
  { scale: 0.94, opacity: 0.32, delay: 0, pull: 2 },
  { scale: 0.8, opacity: 0.48, delay: 1.5, pull: 4 },
  { scale: 0.66, opacity: 0.72, delay: 3, pull: 7 },
]

const DRIFT = [
  { x: -6, y: -4 },
  { x: 6, y: -8 },
  { x: -5, y: 5 },
  { x: 6, y: 7 },
  { x: 3, y: -6 },
  { x: 0, y: 0 },
]

export default function HeroBlobs() {
  const root = useRef(null)
  const group = useRef(null)
  const halo = useRef(null)
  const rings = useRef(null)

  useEffect(() => {
    if (SHAPES.length < 2 || !root.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const morphs = []

    const ctx = gsap.context(() => {
      const paths = gsap.utils.toArray('[data-blob]')

      // Morph lewat attr, tanpa plugin. Cukup karena keenam path punya
      // struktur perintah identik, M diikuti enam Q.
      paths.forEach((path, i) => {
        gsap.set(path, { transformOrigin: 'center center', scale: LAYERS[i].scale })
        const order = gsap.utils.shuffle([...SHAPES])
        const tl = gsap.timeline({ repeat: -1, yoyo: true, delay: LAYERS[i].delay })
        order.forEach((d) => tl.to(path, { duration: 3, attr: { d }, ease: 'power1.inOut' }))
        morphs.push(tl)
      })

      gsap.from(group.current, {
        scale: 0.4,
        opacity: 0,
        rotation: -14,
        duration: 1.8,
        ease: 'expo.out',
        transformOrigin: 'center center',
      })

      const float = gsap.timeline({ repeat: -1, yoyo: true, delay: 1.2 })
      DRIFT.forEach((p) => {
        float.to(group.current, { duration: 3.4, x: p.x, y: p.y, ease: 'power1.inOut' })
      })

      gsap.to(group.current, {
        scale: 1.05,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.8,
        transformOrigin: 'center center',
      })

      // Denyut tetap pada halo. Ini yang membuatnya terasa bernapas bahkan
      // ketika kursor jauh dan tidak ada interaksi sama sekali.
      gsap.to(halo.current, {
        opacity: 0.78,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // quickTo menyiapkan setter sekali di depan, jadi tiap gerakan mouse
      // hanya memperbarui nilai target, bukan membuat tween baru.
      const setX = paths.map((p) => gsap.quickTo(p, 'x', { duration: 0.7, ease: 'power3.out' }))
      const setY = paths.map((p) => gsap.quickTo(p, 'y', { duration: 0.7, ease: 'power3.out' }))
      const setHalo = gsap.quickTo(halo.current, 'scale', { duration: 0.6, ease: 'power3.out' })

      let near = false

      const emitRing = () => {
        const ring = document.createElement('span')
        ring.style.cssText =
          'position:absolute;inset:0;border-radius:9999px;border:1px solid var(--ultra);pointer-events:none'
        rings.current.appendChild(ring)
        gsap.fromTo(
          ring,
          { scale: 0.42, opacity: 0.55 },
          {
            scale: 1.5,
            opacity: 0,
            duration: 1.1,
            ease: 'expo.out',
            onComplete: () => ring.remove(),
          },
        )
      }

      const onMove = (e) => {
        const r = root.current.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        const reach = r.width * 0.95
        // Pengaruh meluruh linear dari pusat. Nol berarti kursor di luar jangkauan.
        const inf = Math.max(0, 1 - Math.hypot(dx, dy) / reach)

        paths.forEach((_, i) => {
          setX[i]((dx / reach) * LAYERS[i].pull * inf)
          setY[i]((dy / reach) * LAYERS[i].pull * inf)
        })
        setHalo(1 + inf * 0.22)
        morphs.forEach((tl) => tl.timeScale(1 + inf * 1.9))

        // Riak dilepas sekali saat kursor menyentuh, bukan terus menerus
        // selama kursor berada di dalam jangkauan.
        if (inf > 0.62 && !near) {
          near = true
          emitRing()
        } else if (inf < 0.45) {
          near = false
        }
      }

      const onLeave = () => {
        paths.forEach((_, i) => {
          setX[i](0)
          setY[i](0)
        })
        setHalo(1)
        morphs.forEach((tl) => tl.timeScale(1))
        near = false
      }

      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeave)

      return () => {
        window.removeEventListener('pointermove', onMove)
        document.removeEventListener('pointerleave', onLeave)
      }
    }, root)

    return () => ctx.revert()
  }, [])

  if (SHAPES.length === 0) return null

  return (
    <div ref={root} aria-hidden="true" className="relative isolate h-full w-full">
      {/* Cahaya latar terpisah dari SVG, supaya blur besarnya tidak ikut
          dihitung ulang setiap kali bentuk blob berubah. */}
      <div
        ref={halo}
        className="absolute left-1/2 top-1/2 -z-10 h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgb(103 232 249 / 0.42) 0%, rgb(3 105 161 / 0.16) 45%, transparent 70%)',
          filter: 'blur(34px)',
        }}
      />

      {/* Wadah riak. Kosong sampai kursor menyentuh jangkauan orb. */}
      <div ref={rings} className="pointer-events-none absolute inset-[8%]" />

      <svg ref={group} viewBox="0 0 100 100" className="block h-full w-full will-change-transform">
        <defs>
          <linearGradient id="orb-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0891B2" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>

        {/* ponytail: lapis terluar dulu memakai filter feMorphology untuk halo
            yang mengikuti lekuk blob. Karena atribut d path ini diubah GSAP tiap
            frame, seluruh rantai filternya ikut dihitung ulang tiap frame tanpa
            henti selama halaman terbuka. Halo lembutnya sendiri sudah datang dari
            div radial-gradient di belakang, yang diblur sekali lalu cukup
            diskalakan. Yang hilang hanya ketegasan tepi halo pada lapis terluar. */}
        {LAYERS.map((l, i) => (
          <path
            key={i}
            data-blob
            d={SHAPES[(i * 2) % SHAPES.length]}
            fill="url(#orb-fill)"
            opacity={l.opacity}
          />
        ))}
      </svg>
    </div>
  )
}
