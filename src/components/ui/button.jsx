import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-mono uppercase tracking-[0.1em] transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        outline: 'border border-rule bg-card text-muted hover:border-faint hover:text-ink',
        solid: 'border border-ultra bg-ultra text-paper',
        ghost: 'border border-transparent text-muted hover:text-ultra',
        quiet: 'border border-rule bg-transparent text-muted hover:border-ultra hover:text-ultra',
      },
      /* min-h-11 memenuhi target sentuh 44px di mobile.
         Di md ke atas pointer sudah presisi, jadi kepadatan boleh kembali rapat. */
      size: {
        sm: 'min-h-11 px-3 text-xs md:min-h-8 md:py-1.5',
        md: 'min-h-11 px-3.5 text-xs md:min-h-9 md:py-2',
        lg: 'min-h-12 px-[18px] text-xs md:min-h-10 md:py-2.5',
      },
    },
    defaultVariants: { variant: 'outline', size: 'md' },
  },
)

const Button = React.forwardRef(function Button(
  { className, variant, size, asChild = false, ...props },
  ref,
) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      ref={ref}
      type={asChild ? undefined : props.type || 'button'}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
})

export { Button, buttonVariants }
