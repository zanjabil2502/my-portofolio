import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Sapuan stabilo untuk bagian yang memang harus terbaca.
 *
 * Memakai elemen <mark> supaya screen reader ikut menandainya sebagai teks penting.
 * Kalau hanya diberi background, sorotan itu hilang begitu warnanya tidak terlihat.
 *
 * ponytail: dipakai hemat. Kalau semua disorot, tidak ada yang tersorot.
 */
export default function Highlight({ children, className, sweep = true }) {
  const ref = useRef(null)
  const [on, setOn] = useState(!sweep)

  useEffect(() => {
    if (!sweep || !ref.current) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setOn(true)
        io.disconnect()
      },
      { threshold: 0.6 },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [sweep])

  return (
    <mark
      ref={ref}
      className={cn('stabilo bg-transparent', sweep && 'stabilo-sweep', on && 'is-on', className)}
    >
      {children}
    </mark>
  )
}
