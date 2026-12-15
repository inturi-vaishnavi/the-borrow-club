import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'sage' | 'warm'
}

const toneStyles = {
  sage: 'bg-sage-soft text-forest',
  warm: 'bg-warm-soft text-warm',
}

export function Badge({
  tone = 'sage',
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
