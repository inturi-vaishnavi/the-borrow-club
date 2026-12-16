export const listingConditionOptions = [
  'New',
  'Like new',
  'Good',
  'Fair',
] as const

export type ListingCondition = (typeof listingConditionOptions)[number]

export type CategoryIconName =
  | 'camera'
  | 'projector'
  | 'tools'
  | 'camping'
  | 'events'
  | 'kitchen'
  | 'sports'
  | 'travel'
  | 'shirt'
  | 'party-popper'
  | 'hammer'
  | 'dumbbell'
  | 'luggage'
  | 'baby'

export type MarketplaceCategoryTone = 'cream' | 'sage' | 'beige'

export interface MarketplaceSubcategory {
  slug: string
  name: string
}

export interface MarketplaceCategory {
  slug: string
  name: string
  description: string
  iconName: CategoryIconName
  tone?: MarketplaceCategoryTone
  subcategories: MarketplaceSubcategory[]
}

export interface ListingImage {
  url: string
  alt: string
  isPrimary?: boolean
}

export interface ListingAvailability {
  unavailableDateRanges: {
    startDate: string
    endDate: string
  }[]
}

export interface ListingOwner {
  id: string
  name: string
  locality: string
  profileImageUrl?: string
  rating?: number
  reviewCount?: number
}

export interface MarketplaceListing {
  id: string
  title: string
  categorySlug: string
  subcategorySlug?: string
  description: string
  brand?: string
  model?: string
  dailyPriceInr: number
  securityDepositInr: number
  minimumRentalDays: number
  condition: ListingCondition
  city: string
  locality: string
  images: ListingImage[]
  includedAccessories: string[]
  accessoriesDisclosure?: string
  existingDamage?: string
  rentalTerms: string[]
  pickupExpectations?: string
  returnExpectations?: string
  usageInstructions?: string
  additionalConditions?: string
  availability: ListingAvailability
  owner: ListingOwner
}
