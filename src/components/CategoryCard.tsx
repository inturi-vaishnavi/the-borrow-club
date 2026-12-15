import { Link } from 'react-router-dom'
import type { CategoryIconName } from '../types/marketplace'
import { CategoryIcon } from './navigation/CategoryIcon'

export interface CategoryCardProps {
  name: string
  iconName: CategoryIconName
  tone: 'cream' | 'sage' | 'beige'
  to?: string
  filterValue?: string
  isSelected?: boolean
  onSelect?: (filterValue: string) => void
}

const toneStyles = {
  cream: 'bg-warm-linen/70',
  sage: 'bg-silver-mist/75',
  beige: 'bg-warm-linen/55',
}

export function CategoryCard({
  name,
  iconName,
  tone,
  to,
  filterValue,
  isSelected = false,
  onSelect,
}: CategoryCardProps) {
  const content = (
    <>
      <span className="mx-auto inline-flex size-12 items-center justify-center">
        <CategoryIcon
          iconName={iconName}
          strokeWidth={1.65}
          className="size-7 text-primary"
        />
      </span>
      <h3 className="mt-2 text-sm font-semibold text-primary">{name}</h3>
    </>
  )

  const className = `rounded-card border px-3 py-4 text-center transition-colors ${toneStyles[tone]} ${
        isSelected
          ? 'border-primary shadow-soft'
          : 'border-border hover:border-primary/30'
      }`

  if (to) {
    return (
      <Link
        to={to}
        aria-label={`Browse ${name}`}
        className={className}
      >
        {content}
      </Link>
    )
  }

  return (
    <button
      type="button"
      aria-label={`Filter rentals by ${name}`}
      aria-pressed={isSelected}
      onClick={() => {
        if (filterValue) onSelect?.(filterValue)
      }}
      className={className}
    >
      {content}
    </button>
  )
}
