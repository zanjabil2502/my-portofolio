import { cn } from '@/lib/utils'

/**
 * Kepala seksi dengan nomor urut.
 *
 * Nomor bukan hiasan. Halaman ini panjang, dan angka memberi tahu pembaca
 * ada di bagian ke berapa, sesuatu yang tidak bisa disampaikan judul mana pun
 * sendirian.
 */
export function Eyebrow({ no, children, className }) {
  return (
    <p
      className={cn(
        'mb-4 flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ultra',
        className,
      )}
    >
      {no && <span className="tabular-nums opacity-70">{no}</span>}
      <span aria-hidden="true" className="h-px w-6 translate-y-[-3px] bg-ultra" />
      {children}
    </p>
  )
}

/**
 * Pemisah antar seksi: garis rambut dengan satu tanda sudut di kiri.
 * Ruang kosong saja membuat tujuh seksi terasa mengalir tanpa batas,
 * dan pembaca kehilangan rasa sudah menyelesaikan satu bagian.
 */
export function Divider() {
  return (
    <span
      aria-hidden="true"
      className="absolute left-0 top-0 h-2 w-2 border-l border-t border-ultra"
    />
  )
}
