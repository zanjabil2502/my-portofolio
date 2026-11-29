import { cn } from '@/lib/utils'

/**
 * Label kecil di atas judul seksi, dengan nomor urut.
 *
 * Nomor bukan hiasan. Halaman ini panjang, dan angka memberi tahu pembaca
 * ada di bagian ke berapa. tone="dark" dipakai di atas panel gelap dan foto.
 */
export function Eyebrow({ no, children, className, tone }) {
  return (
    <p
      className={cn(
        'eyebrow mb-3 mt-0 flex items-center gap-2',
        tone === 'dark' ? 'text-cyan-100' : 'text-ultra',
        className,
      )}
    >
      {no && <span className="font-mono text-xs font-normal tabular-nums opacity-70">{no}</span>}
      {children}
    </p>
  )
}

/** Kepala seksi: label, judul (boleh berisi satu frasa text-grad), dan pengantar opsional. */
export function SectionHead({ no, eyebrow, title, children, className, tone }) {
  const dark = tone === 'dark'
  return (
    <div className={cn('mb-10 md:mb-14', className)}>
      <Eyebrow no={no} tone={tone}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={cn(
          'max-w-3xl text-[clamp(28px,4vw,46px)] font-semibold leading-tight',
          dark && 'text-white',
        )}
      >
        {title}
      </h2>
      {children && (
        <p className={cn('mb-0 mt-4 max-w-[68ch] text-lg leading-relaxed', dark ? 'text-white/85' : 'text-muted')}>
          {children}
        </p>
      )}
    </div>
  )
}
