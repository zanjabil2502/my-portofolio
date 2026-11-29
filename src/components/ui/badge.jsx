import * as React from 'react'
import { cn } from '@/lib/utils'

const tones = {
  neutral: 'border-rule bg-card text-muted',
  accent: 'border-transparent bg-ultra-soft text-ultra',
}

/**
 * Badge netral. Kategori karya ditandai titik berwarna dari token --cat-*,
 * bukan latar berwarna: enam warna latar sekaligus membuat daftar panjang
 * terlihat ramai. Labelnya selalu tampil, jadi warna hanya penguat.
 */
function Badge({ className, tone = 'neutral', type, children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium',
        tones[tone],
        className,
      )}
      {...props}
    >
      {type && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ background: `var(--cat-${type})` }}
        />
      )}
      {children}
    </span>
  )
}

export { Badge }
