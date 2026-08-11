import * as React from 'react'
import { cn } from '@/lib/utils'

/** Card memakai registration marks sebagai default, itu signature struktural halaman ini. */
const Card = React.forwardRef(function Card({ className, marks = true, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn('border border-rule bg-card', marks && 'marks', className)}
      {...props}
    />
  )
})

const CardHeader = React.forwardRef(function CardHeader({ className, ...props }, ref) {
  return <div ref={ref} className={cn('px-5 pt-5', className)} {...props} />
})

const CardTitle = React.forwardRef(function CardTitle({ className, ...props }, ref) {
  return (
    <h3
      ref={ref}
      className={cn('font-mono text-sm uppercase tracking-[0.12em] text-ultra', className)}
      {...props}
    />
  )
})

const CardContent = React.forwardRef(function CardContent({ className, ...props }, ref) {
  return <div ref={ref} className={cn('p-5', className)} {...props} />
})

export { Card, CardHeader, CardTitle, CardContent }
