import type { CategoryIconName } from '../types/marketplace'
import { CategoryIcon } from './navigation/CategoryIcon'

export interface CategoryCardProps {
  name: string
  iconName: CategoryIconName
  tone: 'cream' | 'sage' | 'beige'
  filterValue: string
  isSelected: boolean
  onSelect: (filterValue: string) => void
}

const toneStyles = {
  cream: 'bg-cream-strong/70',
  sage: 'bg-sage-soft/75',
  beige: 'bg-warm-soft/55',
}

export function CategoryCard({
  name,
  iconName,
  tone,
  filterValue,
  isSelected,
  onSelect,
}: CategoryCardProps) {
  return (
    <button
      type="button"
      aria-label={`Filter rentals by ${name}`}
      aria-pressed={isSelected}
      onClick={() => onSelect(filterValue)}
      className={`rounded-card border px-3 py-4 text-center transition-colors ${toneStyles[tone]} ${
        isSelected
          ? 'border-forest shadow-soft'
          : 'border-forest/10 hover:border-forest/30'
      }`}
    >
      <span className="mx-auto inline-flex size-12 items-center justify-center">
        <CategoryIcon
          iconName={iconName}
          strokeWidth={1.65}
          className="size-7 text-forest"
        />
      </span>
      <h3 className="mt-2 text-sm font-semibold text-forest">{name}</h3>
    </button>
  )
}
