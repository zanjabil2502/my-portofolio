import { useEffect, useRef } from 'react'

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)

/**
 * Satu registry untuk seluruh elemen parallax di halaman.
 *
 * Versi sebelumnya memberi tiap elemen satu instansi animasi anime.js dengan
 * onScroll dan sync, jadi enam interpolasi berjalan berdampingan dan terus
 * bekerja walau halaman sedang diam. Di sini hanya ada satu listener scroll dan
 * satu frame yang dijadwalkan saat scroll benar benar terjadi, lalu berhenti
 * total begitu pembaca berhenti menggulir.
 *
 * ponytail: pembacaan geometri dikumpulkan lebih dulu, penulisan transform
 * menyusul belakangan. Kalau keduanya diselang seling, tiap getBoundingClientRect
 * memaksa layout ulang atas transform yang baru saja ditulis.
 */
const items = new Set()
let pending = 0
let maxScroll = 1
let bound = false

function measure() {
  const el = document.documentElement
  maxScroll = Math.max(1, el.scrollHeight - el.clientHeight)
}

function frame() {
  pending = 0
  const vh = window.innerHeight
  const scrolled = window.scrollY

  for (const it of items) {
    if (it.rectBased) it.rect = it.el.getBoundingClientRect()
  }
  for (const it of items) {
    it.el.style.transform = `translate3d(0,${it.offset(vh, scrolled)}px,0)`
  }
}

function schedule() {
  if (!pending) pending = requestAnimationFrame(frame)
}

function onResize() {
  measure()
  schedule()
}

function register(item) {
  items.add(item)
  if (!bound) {
    bound = true
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', onResize)
  }
  schedule()

  return () => {
    items.delete(item)
    item.el.style.transform = ''
    if (items.size === 0) {
      bound = false
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', onResize)
      if (pending) {
        cancelAnimationFrame(pending)
        pending = 0
      }
    }
  }
}

/**
 * Parallax untuk elemen yang masuk viewport dari bawah.
 * Rentangnya dihitung dari traversal elemen itu sendiri, dari +strength saat
 * puncaknya menyentuh dasar layar sampai -strength saat dasarnya melewati atas.
 */
export function useParallax({ strength = 48 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReduced()) return

    return register({
      el,
      rectBased: true,
      rect: null,
      // Offset yang sedang terpasang harus dikurangkan lebih dulu. rect.top
      // sudah mengandung transform yang kita tulis pada frame sebelumnya, jadi
      // tanpa koreksi ini keluarannya berumpan balik ke dirinya sendiri dan
      // elemennya merayap menjauh alih alih mengikuti scroll.
      applied: 0,
      offset(vh) {
        const r = this.rect
        if (!r) return this.applied
        const top = r.top - this.applied
        const p = clamp01((vh - top) / (vh + r.height))
        this.applied = strength - 2 * strength * p
        return this.applied
      },
    })
  }, [strength])

  return ref
}

/**
 * Parallax untuk elemen yang sudah terlihat sejak scroll nol, misalnya isi hero.
 * Diikat ke scroll dokumen, bukan ke traversal elemen, supaya bergerak sejak
 * sentuhan pertama. Tidak perlu membaca geometri sama sekali.
 */
export function useScrollParallax({ shift = -60 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReduced()) return

    return register({
      el,
      rectBased: false,
      offset(vh, scrolled) {
        return shift * clamp01(scrolled / maxScroll)
      },
    })
  }, [shift])

  return ref
}
