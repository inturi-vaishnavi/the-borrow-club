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
import type { CategoryIconName } from '../../types/marketplace'

interface CategoryIconProps {
  iconName: CategoryIconName
  className?: string
  strokeWidth?: number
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
  shirt: Shirt,
  'party-popper': PartyPopper,
  hammer: Hammer,
  dumbbell: Dumbbell,
  luggage: Luggage,
  baby: Baby,
}

export function CategoryIcon({
  iconName,
  className = 'size-5',
  strokeWidth = 1.75,
}: CategoryIconProps) {
  const Icon = iconMap[iconName]

  return (
    <Icon
      aria-hidden="true"
      className={className}
      strokeWidth={strokeWidth}
    />
  )
}
