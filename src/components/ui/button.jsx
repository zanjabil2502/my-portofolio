import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium no-underline transition duration-200 cursor-pointer active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        solid: 'btn-grad hover:-translate-y-0.5',
        outline: 'border border-rule bg-card text-ink hover:border-ultra hover:text-ultra',
        quiet: 'border border-rule bg-transparent text-muted hover:border-ultra hover:text-ultra',
        ghost: 'text-muted hover:bg-ultra-soft hover:text-ultra',
      },
      /* min-h-11 memenuhi target sentuh 44px di mobile.
         Di md ke atas pointer sudah presisi, jadi kepadatan boleh kembali rapat. */
      size: {
        sm: 'min-h-11 px-4 text-sm md:min-h-9',
        md: 'min-h-11 px-4 text-sm md:min-h-10',
        lg: 'min-h-12 px-6 text-base',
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
