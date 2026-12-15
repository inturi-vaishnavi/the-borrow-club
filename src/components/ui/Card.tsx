import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export type CardProps = HTMLAttributes<HTMLDivElement>

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-card border border-forest/10 bg-cream-strong/45 shadow-soft',
        className,
      )}
      {...props}
    />
  )
}
