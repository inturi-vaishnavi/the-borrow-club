import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'sage' | 'warm' | 'powder' | 'linen' | 'accent'
}

const toneStyles = {
  sage: 'bg-powder-blue/55 text-primary',
  warm: 'bg-warm-linen text-text',
  powder: 'bg-powder-blue/55 text-primary',
  linen: 'bg-warm-linen text-text',
  accent: 'bg-accent text-primary',
}

export function Badge({
  tone = 'powder',
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-pill px-3 py-1 text-xs font-medium',
        toneStyles[tone],
        className,
      )}
      {...props}
    />
  )
}
