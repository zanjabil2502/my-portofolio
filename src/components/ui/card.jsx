import * as React from 'react'
import { cn } from '@/lib/utils'

const Card = React.forwardRef(function Card({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn('glass rounded-[22px]', className)}
      {...props}
    />
  )
})

/**
 * Chip ikon. Satu perlakuan untuk seluruh halaman: warna aksen, garis 1.75,
 * ukuran 18. Ikon dibedakan oleh bentuknya, bukan oleh warna chipnya.
 */
function IconChip({ icon: Icon, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ultra-soft text-ultra',
        className,
      )}
    >
      <Icon size={18} strokeWidth={1.75} />
    </span>
  )
}

export { Card, IconChip }
