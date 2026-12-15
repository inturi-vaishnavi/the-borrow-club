import {
  Camera,
  CookingPot,
  Dumbbell,
  Hammer,
  Luggage,
  PartyPopper,
  Projector,
  TentTree,
  type LucideIcon,
} from 'lucide-react'
import type { CategoryIconName } from '../data/marketplace'

export interface CategoryCardProps {
  name: string
  iconName: CategoryIconName
  tone: 'cream' | 'sage' | 'beige'
}

const iconMap: Record<CategoryIconName, LucideIcon> = {
  camera: Camera,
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
}: CategoryCardProps) {
  const Icon = iconMap[iconName]

  return (
    <article
      className={`rounded-card border border-forest/10 px-3 py-4 text-center ${toneStyles[tone]}`}
    >
      <span className="mx-auto inline-flex size-12 items-center justify-center">
        <Icon
          aria-hidden="true"
          strokeWidth={1.65}
          className="size-7 text-forest"
        />
      </span>
      <h3 className="mt-2 text-sm font-semibold text-forest">{name}</h3>
    </article>
  )
}
