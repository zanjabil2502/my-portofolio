import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center whitespace-nowrap border px-2 py-[3px] font-mono text-xs uppercase tracking-[0.14em]',
  {
    variants: {
      tone: {
        neutral: 'border-rule bg-card text-muted',
        accent: 'border-ultra bg-card text-ultra',
        filled: 'border-ultra bg-ultra text-paper',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
)

/** Project pribadi sengaja jadi satu satunya badge terisi, supaya langsung terbaca di daftar panjang. */
const toneByType = {
  personal: 'filled',
  produk: 'accent',
}

function Badge({ className, tone, type, ...props }) {
  const resolved = tone || toneByType[type] || 'neutral'
  return <span className={cn(badgeVariants({ tone: resolved }), className)} {...props} />
}

export { Badge, badgeVariants }
