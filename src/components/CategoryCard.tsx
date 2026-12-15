import {
  Baby,
  Camera,
  CookingPot,
  Dumbbell,
  Hammer,
  Luggage,
  PartyPopper,
  Projector,
  Shirt,
  TentTree,
  type LucideIcon,
} from 'lucide-react'
import type { CategoryIconName } from '../types/marketplace'

export interface CategoryCardProps {
  name: string
  iconName: CategoryIconName
  tone: 'cream' | 'sage' | 'beige'
  filterValue: string
  isSelected: boolean
  onSelect: (filterValue: string) => void
}

const iconMap: Record<CategoryIconName, LucideIcon> = {
  camera: Camera,
  shirt: Shirt,
  'party-popper': PartyPopper,
  hammer: Hammer,
  dumbbell: Dumbbell,
  luggage: Luggage,
  baby: Baby,
  projector: Projector,
  tools: Hammer,
  camping: TentTree,
  events: PartyPopper,
  kitchen: CookingPot,
  sports: Dumbbell,
  travel: Luggage,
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
  const Icon = iconMap[iconName]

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
        <Icon
          aria-hidden="true"
          strokeWidth={1.65}
          className="size-7 text-forest"
        />
      </span>
      <h3 className="mt-2 text-sm font-semibold text-forest">{name}</h3>
    </button>
  )
}
