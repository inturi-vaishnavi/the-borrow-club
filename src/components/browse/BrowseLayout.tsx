import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { featuredRentals } from '../../data/marketplace'
import {
  LOCATION_OPTIONS,
  useLocationPreference,
  type LocationOption,
} from '../../hooks/useLocationPreference'
import { useUserListings } from '../../hooks/useUserListings'
import {
  filterAndSortListings,
  isBrowseSortOption,
  isListingCondition,
  isLocationOption,
  parsePrice,
  type BrowseSortOption,
} from '../../lib/browseFilters'
import type {
  ListingCondition,
  MarketplaceCategory,
} from '../../types/marketplace'
import { BrowseCategoryNav } from './BrowseCategoryNav'
import type { BrowseFilterControlsProps } from './BrowseFilterControls'
import { BrowseFilterDrawer } from './BrowseFilterDrawer'
import { BrowseFilterSidebar } from './BrowseFilterSidebar'
import { BrowseRentalGrid } from './BrowseRentalGrid'
import { BrowseToolbar } from './BrowseToolbar'

interface BrowseLayoutProps {
  category?: MarketplaceCategory
}

function getLocationFromParams(
  locationParam: string | null,
  fallback: LocationOption,
) {
  if (!locationParam) return fallback

  return (
    LOCATION_OPTIONS.find((option) => option === locationParam) ?? fallback
  )
}

export function BrowseLayout({ category }: BrowseLayoutProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [preferredLocation, setPreferredLocation] = useLocationPreference()
  const userListingRecords = useUserListings()
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)
  const filterButtonRef = useRef<HTMLButtonElement>(null)
  const closeFilterDrawer = useCallback(
    () => setIsFilterDrawerOpen(false),
    [],
  )

  const rawLocation = searchParams.get('location')
  const selectedLocation = getLocationFromParams(
    rawLocation,
    preferredLocation,
  )
  const query = searchParams.get('q')?.trim() ?? ''
  const minPriceValue = parsePrice(searchParams.get('minPrice'))
  const maxPriceValue = parsePrice(searchParams.get('maxPrice'))
  const rawCondition = searchParams.get('condition') ?? ''
  const condition: ListingCondition | '' = isListingCondition(rawCondition)
    ? rawCondition
    : ''
  const rawSort = searchParams.get('sort')
  const sort: BrowseSortOption =
    rawSort && isBrowseSortOption(rawSort) ? rawSort : 'relevance'

  useEffect(() => {
    const nextParams = new URLSearchParams(searchParams)
    const rawQuery = nextParams.get('q')
    const trimmedQuery = rawQuery?.trim() ?? ''
    let shouldReplace = false

    if (rawQuery !== null && rawQuery !== trimmedQuery) {
      if (trimmedQuery) nextParams.set('q', trimmedQuery)
      else nextParams.delete('q')
      shouldReplace = true
    }

    if (rawLocation !== null) {
      if (isLocationOption(rawLocation)) {
        if (rawLocation === 'Hyderabad') {
          setPreferredLocation('Hyderabad')
          nextParams.delete('location')
          shouldReplace = true
        } else {
          setPreferredLocation(rawLocation)
        }
      } else {
        nextParams.delete('location')
        shouldReplace = true
      }
    }

    for (const key of ['minPrice', 'maxPrice']) {
      const rawValue = nextParams.get(key)
      if (rawValue !== null && parsePrice(rawValue) === null) {
        nextParams.delete(key)
        shouldReplace = true
      }
    }

    const rawConditionValue = nextParams.get('condition')
    if (rawConditionValue !== null && !isListingCondition(rawConditionValue)) {
      nextParams.delete('condition')
      shouldReplace = true
    }

    const rawSortValue = nextParams.get('sort')
    if (rawSortValue !== null) {
      if (!isBrowseSortOption(rawSortValue) || rawSortValue === 'relevance') {
        nextParams.delete('sort')
        shouldReplace = true
      }
    }

    if (shouldReplace) setSearchParams(nextParams, { replace: true })
  }, [rawLocation, searchParams, setPreferredLocation, setSearchParams])

  const updateSearchParam = useCallback(
    (key: string, value: string, defaultValue = '', replace = true) => {
      const nextParams = new URLSearchParams(searchParams)
      const normalizedValue = value.trim()

      if (!normalizedValue || normalizedValue === defaultValue) {
        nextParams.delete(key)
      } else {
        nextParams.set(key, normalizedValue)
      }

      if (nextParams.toString() !== searchParams.toString()) {
        setSearchParams(nextParams, { replace })
      }
    },
    [searchParams, setSearchParams],
  )

  const updatePrice = (key: 'minPrice' | 'maxPrice', value: string) => {
    if (!value.trim()) {
      updateSearchParam(key, '')
      return
    }

    const price = parsePrice(value)
    if (price !== null) updateSearchParam(key, String(price))
  }

  const handleLocationChange = (location: LocationOption) => {
    setPreferredLocation(location)
    updateSearchParam('location', location, 'Hyderabad', false)
  }

  const clearAllFilters = useCallback(() => {
    setPreferredLocation(LOCATION_OPTIONS[0])
    const nextParams = new URLSearchParams(searchParams)

    for (const key of [
      'q',
      'location',
      'minPrice',
      'maxPrice',
      'condition',
      'minRating',
      'availability',
      'sort',
    ]) {
      nextParams.delete(key)
    }

    if (nextParams.toString() !== searchParams.toString()) {
      setSearchParams(nextParams)
    }
  }, [searchParams, setPreferredLocation, setSearchParams])

  const invalidPriceRange =
    minPriceValue !== null &&
    maxPriceValue !== null &&
    minPriceValue > maxPriceValue

  const activeUserListings = useMemo(
    () =>
      userListingRecords
        .filter((record) => record.status === 'active')
        .map((record) => record.listing),
    [userListingRecords],
  )
  const marketplaceListings = useMemo(
    () => [...featuredRentals, ...activeUserListings],
    [activeUserListings],
  )
  const baseListings = useMemo(
    () =>
      category
        ? marketplaceListings.filter(
            (listing) => listing.categorySlug === category.slug,
          )
        : marketplaceListings,
    [category, marketplaceListings],
  )
  const listings = useMemo(
    () =>
      filterAndSortListings(baseListings, {
        query,
        location: selectedLocation,
        minPrice: minPriceValue,
        maxPrice: maxPriceValue,
        condition,
        sort,
      }),
    [
      baseListings,
      condition,
      maxPriceValue,
      minPriceValue,
      query,
      selectedLocation,
      sort,
    ],
  )

  const activeFilterCount = [
    Boolean(query),
    selectedLocation !== 'Hyderabad',
    minPriceValue !== null,
    maxPriceValue !== null,
    Boolean(condition),
    sort !== 'relevance',
  ].filter(Boolean).length

  const filterControls: Omit<BrowseFilterControlsProps, 'idPrefix'> = {
    selectedLocation,
    onLocationChange: handleLocationChange,
    minPrice: minPriceValue === null ? '' : String(minPriceValue),
    maxPrice: maxPriceValue === null ? '' : String(maxPriceValue),
    condition,
    invalidPriceRange,
    onMinPriceChange: (value) => updatePrice('minPrice', value),
    onMaxPriceChange: (value) => updatePrice('maxPrice', value),
    onConditionChange: (value) =>
      updateSearchParam('condition', value, '', false),
    onClearAll: clearAllFilters,
  }
  const activeFilters = [
    ...(query
      ? [
          {
            label: `Search: ${query}`,
            onClear: () => updateSearchParam('q', '', '', false),
          },
        ]
      : []),
    ...(selectedLocation !== 'Hyderabad'
      ? [
          {
            label: `Location: ${selectedLocation}`,
            onClear: () => handleLocationChange('Hyderabad'),
          },
        ]
      : []),
    ...(minPriceValue !== null
      ? [
          {
            label: `Min. ₹${minPriceValue}/day`,
            onClear: () => updatePrice('minPrice', ''),
          },
        ]
      : []),
    ...(maxPriceValue !== null
      ? [
          {
            label: `Max. ₹${maxPriceValue}/day`,
            onClear: () => updatePrice('maxPrice', ''),
          },
        ]
      : []),
    ...(condition
      ? [
          {
            label: `Condition: ${condition}`,
            onClear: () => updateSearchParam('condition', '', '', false),
          },
        ]
      : []),
    ...(sort !== 'relevance'
      ? [
          {
            label:
              sort === 'price-asc'
                ? 'Price: low to high'
                : 'Price: high to low',
            onClear: () =>
              updateSearchParam('sort', 'relevance', 'relevance', false),
          },
        ]
      : []),
  ]

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-dusty-rose">
          Hyderabad rentals
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-primary sm:text-5xl">
          {category ? category.name : 'Find something to borrow.'}
        </h1>
        <p className="mt-5 text-base leading-7 text-muted-text">
          {category
            ? category.description
            : 'Discover useful everyday items from people nearby. Browse sample listings and locally saved demo listings, then compare rental details.'}
        </p>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-y border-border py-4 text-sm text-muted-text">
          {query && (
            <p>
              Search:{' '}
              <span className="font-semibold text-primary">“{query}”</span>
            </p>
          )}
          <p>
            Location:{' '}
            <span className="font-semibold text-primary">
              {selectedLocation === 'Hyderabad'
                ? 'Hyderabad (All locations)'
                : selectedLocation}
            </span>
          </p>
        </div>
      </header>

      <div className="mt-8">
        <BrowseCategoryNav activeCategorySlug={category?.slug} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <BrowseFilterSidebar {...filterControls} />

        <div className="min-w-0">
          <BrowseToolbar
            resultCount={listings.length}
            sort={sort}
            activeFilterCount={activeFilterCount}
            onSortChange={(value) =>
              updateSearchParam('sort', value, 'relevance', false)
            }
            onOpenFilters={() => setIsFilterDrawerOpen(true)}
            filterButtonRef={filterButtonRef}
          />
          {activeFilters.length > 0 && (
            <div
              role="group"
              aria-label="Applied filters"
              className="mt-4 flex flex-wrap gap-2"
            >
              {activeFilters.map((filter) => (
                <button
                  key={filter.label}
                  type="button"
                  onClick={filter.onClear}
                  className="inline-flex min-h-9 items-center rounded-pill border border-border bg-surface px-3 text-xs font-medium text-primary hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  aria-label={`Remove ${filter.label} filter`}
                >
                  {filter.label}
                  <span aria-hidden="true" className="ml-2">
                    ×
                  </span>
                </button>
              ))}
            </div>
          )}
          <div className="mt-6">
            <BrowseRentalGrid
              listings={listings}
              onClearFilters={clearAllFilters}
            />
          </div>
        </div>
      </div>
      <BrowseFilterDrawer
        {...filterControls}
        isOpen={isFilterDrawerOpen}
        onClose={closeFilterDrawer}
        triggerRef={filterButtonRef}
      />
    </section>
  )
}
