import { useEffect, useRef } from 'react'

const rand = (min, max) => min + Math.random() * (max - min)
const frame = (p) => `translate(${p.x}px, ${p.y}px) rotate(${p.r}deg)`

/* Tiga gumpalan dengan ukuran, warna, dan blur berbeda supaya kepadatannya tidak seragam.
   Radius blur ditekan dari kisaran 96 sampai 140 piksel menjadi 44 sampai 56.
   Biaya blur naik seiring radius dan luas, dan elemen ini selebar 46 sampai 58vw,
   jadi radius besar itu yang paling mahal di seluruh halaman. Kelembutannya sendiri
   sudah datang dari radial-gradient yang memudar ke transparan di 68 persen,
   sehingga blur di sini hanya perlu menghaluskan sisa tepinya. */
const BLOBS = [
  { color: 'var(--smoke-a)', size: 58, blur: 48, left: 8, top: 4 },
  { color: 'var(--smoke-b)', size: 46, blur: 56, left: 62, top: 12 },
  { color: 'var(--smoke-c)', size: 52, blur: 44, left: 34, top: 48 },
]

/**
 * Asap abstrak yang bergerak acak di lapisan paling belakang.
 * Ditaruh di bawah graticule, jadi grid pengukuran melayang di atas kabut,
 * bukan blob yang mengambang sendirian di halaman kosong.
 *
 * ponytail: tiap gumpalan menganimasikan dirinya ke titik acak baru setiap kali selesai,
 * jadi lintasannya tidak pernah berulang tanpa perlu menyimpan keyframe apa pun.
 */
export default function SmokeField() {
  const host = useRef(null)

  useEffect(() => {
    const node = host.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const blobs = Array.from(node.children)
    const timers = []
    const running = []
    let alive = true

    /* ponytail: memakai Web Animations API bawaan, bukan library animasi.
       Durasinya 16 sampai 30 detik per lintasan, dan animasi transform murni
       seperti ini dijalankan compositor tanpa menyentuh main thread sama sekali.
       Sebelumnya anime.js menghitung tiap frame di main thread, bersaing dengan
       scroll dan render React.

       scale sengaja tidak ikut dianimasikan. Menskalakan layer yang diblur
       memaksa browser meraster ulang blurnya sepanjang animasi, sementara
       geser dan putar cukup ditangani compositor dari tekstur yang sama. */
    const drift = (el, at) => {
      if (!alive) return
      const to = {
        x: rand(-0.16, 0.16) * window.innerWidth,
        y: rand(-0.18, 0.18) * window.innerHeight,
        r: rand(-30, 30),
      }
      const anim = el.animate([{ transform: frame(at) }, { transform: frame(to) }], {
        duration: rand(16000, 30000),
        easing: 'ease-in-out',
      })
      running.push(anim)
      anim.onfinish = () => {
        // Posisi akhir dikunci ke style sebelum lintasan berikutnya dimulai.
        // Tanpa ini animasi berakhir tanpa fill dan gumpalannya melompat balik
        // ke titik asal sesaat sebelum animasi baru mengambil alih.
        el.style.transform = frame(to)
        drift(el, to)
      }
    }

    // Jeda awal berbeda supaya ketiganya tidak bergerak serempak.
    blobs.forEach((el, i) => {
      timers.push(setTimeout(() => drift(el, { x: 0, y: 0, r: 0 }), i * 900))
    })

    return () => {
      alive = false
      timers.forEach(clearTimeout)
      running.forEach((a) => a.cancel())
    }
  }, [])

  return (
    <div
      ref={host}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
    >
      {BLOBS.map((b, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: `${b.size}vw`,
            height: `${b.size}vw`,
            background: `radial-gradient(circle at 42% 38%, ${b.color} 0%, transparent 68%)`,
            filter: `blur(${b.blur}px)`,
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  )
}
