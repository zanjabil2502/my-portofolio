import { useEffect, useRef } from 'react'

/**
 * Satu IntersectionObserver untuk seluruh elemen reveal di halaman.
 *
 * Sebelumnya tiap blok yang muncul saat scroll dibungkus komponen Motion
 * tersendiri, jadi ada puluhan observer dan puluhan sistem motion value hidup
 * bersamaan hanya untuk satu fade sekali jalan. Observer di sini dibagi bersama,
 * dan tiap elemen dilepas dari pantauan begitu ia tampil, sehingga daftar
 * pantauan menyusut sendiri sambil pembaca menggulir ke bawah.
 *
 * Transisinya sendiri ada di kelas .reveal pada index.css, jadi animasinya
 * berjalan di compositor tanpa JavaScript per frame.
 */
let shared = null

function observer() {
  if (shared) return shared
  shared = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.classList.add('is-in')
        shared.unobserve(e.target)
      })
    },
    { rootMargin: '0px 0px -8% 0px' },
  )
  return shared
}

/** Untuk satu elemen. delay dalam detik, dipakai menahan blok berurutan. */
export function useReveal(delay = 0) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (delay) el.style.transitionDelay = `${delay}s`
    const io = observer()
    io.observe(el)
    return () => io.unobserve(el)
  }, [delay])

  return ref
}

/**
 * Untuk elemen yang dirender sebagai daftar, misalnya baris katalog.
 * Memasang ref pada tiap baris berarti memanggil hook sebanyak barisnya,
 * jadi di sini seluruh baris di dalam root dipungut sekali jalan.
 */
export function observeReveals(root) {
  if (!root) return () => {}
  const rows = root.querySelectorAll('.reveal:not(.is-in)')
  if (!rows.length) return () => {}

  const io = observer()
  rows.forEach((r) => io.observe(r))
  return () => rows.forEach((r) => io.unobserve(r))
}
