import { useScrollParallax } from '@/hooks/useParallax'

/**
 * Kedalaman halaman datang dari sini, bukan dari satu gambar.
 * Tiga lapis alat ukur bergerak dengan kecepatan berbeda saat scroll:
 * grid kasar paling lambat, grid halus sedang, titik ukur paling cepat.
 * ponytail: fixed dan pointer-events-none, jadi tidak pernah mengganggu layout atau klik.
 */
export default function ParallaxField() {
  const coarse = useScrollParallax({ shift: -90 })
  const fine = useScrollParallax({ shift: -220 })
  const dots = useScrollParallax({ shift: -420 })

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        ref={coarse}
        className="absolute -inset-y-[30%] inset-x-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-a) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-a) 1px, transparent 1px)',
          backgroundSize: '228px 228px',
        }}
      />
      <div
        ref={fine}
        className="absolute -inset-y-[30%] inset-x-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-b) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-b) 1px, transparent 1px)',
          backgroundSize: '38px 38px',
        }}
      />
      <div
        ref={dots}
        className="absolute -inset-y-[40%] inset-x-0 opacity-70"
        style={{
          backgroundImage: 'radial-gradient(var(--grid-a) 1.1px, transparent 1.1px)',
          backgroundSize: '114px 114px',
          backgroundPosition: '57px 57px',
        }}
      />
    </div>
  )
}
