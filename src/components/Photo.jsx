import { cn } from '@/lib/utils'

/* Gambar buatan AI, sudah diperkecil jadi WebP dua ukuran di src/assets/img
   dengan pola nama `{id}-{lebar}.webp`. */
const files = import.meta.glob('../assets/img/*.webp', { eager: true, import: 'default' })

/** Tanpa alt, gambar dianggap dekoratif: maknanya dibawa teks di sekitarnya.
 *  Screenshot yang membawa informasi sendiri diberi alt. */
export default function Photo({ id, className, priority = false, sizes = '100vw', alt = '' }) {
  const s = files[`../assets/img/${id}-800.webp`]
  const l = files[`../assets/img/${id}-1600.webp`]
  return (
    <img
      src={s}
      srcSet={`${s} 800w, ${l} 1600w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'low'}
      decoding="async"
      className={cn('pointer-events-none object-cover', className)}
    />
  )
}
