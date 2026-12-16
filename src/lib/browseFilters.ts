import { categories } from '../data/categories'
import type {
  ListingCondition,
  MarketplaceListing,
} from '../types/marketplace'
import { listingConditionOptions } from '../types/marketplace'
import {
  LOCATION_OPTIONS,
  type LocationOption,
} from '../hooks/useLocationPreference'

export type BrowseSortOption = 'relevance' | 'price-asc' | 'price-desc'

export interface BrowseFilters {
  query: string
  location: LocationOption
  minPrice: number | null
  maxPrice: number | null
  condition: ListingCondition | ''
  sort: BrowseSortOption
}

export function parsePrice(value: string | null): number | null {
  if (value === null || value.trim() === '') return null

  const price = Number(value)
  return Number.isFinite(price) && price >= 0 ? price : null
}

export function isLocationOption(value: string): value is LocationOption {
  return LOCATION_OPTIONS.some((location) => location === value)
}

export function isListingCondition(value: string): value is ListingCondition {
  return listingConditionOptions.some((condition) => condition === value)
}

export function isBrowseSortOption(value: string): value is BrowseSortOption {
  return (
    value === 'relevance' || value === 'price-asc' || value === 'price-desc'
  )
}

export function filterAndSortListings(
  listings: MarketplaceListing[],
  filters: BrowseFilters,
): MarketplaceListing[] {
  const query = filters.query.trim().toLocaleLowerCase()

  const matchingListings = listings.filter((listing) => {
    if (
      filters.location !== 'Hyderabad' &&
      listing.locality !== filters.location
    ) {
      return false
    }

    if (
      filters.minPrice !== null &&
      listing.dailyPriceInr < filters.minPrice
    ) {
      return false
    }

    if (
      filters.maxPrice !== null &&
      listing.dailyPriceInr > filters.maxPrice
    ) {
      return false
    }

    if (filters.condition && listing.condition !== filters.condition) {
      return false
    }

    if (query) {
      const categoryName =
        categories.find((category) => category.slug === listing.categorySlug)
          ?.name ?? ''
      const searchableText =
        `${listing.title} ${listing.description} ${categoryName}`.toLocaleLowerCase()

      if (!searchableText.includes(query)) return false
    }

    return true
  })

  if (filters.sort === 'price-asc') {
    return matchingListings
      .slice()
      .sort((first, second) => first.dailyPriceInr - second.dailyPriceInr)
  }

  if (filters.sort === 'price-desc') {
    return matchingListings
      .slice()
      .sort((first, second) => second.dailyPriceInr - first.dailyPriceInr)
  }

  return matchingListings
}
