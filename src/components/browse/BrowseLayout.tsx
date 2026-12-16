import { useSearchParams } from 'react-router-dom'
import { featuredRentals } from '../../data/marketplace'
import {
  LOCATION_OPTIONS,
  useLocationPreference,
  type LocationOption,
} from '../../hooks/useLocationPreference'
import type { MarketplaceCategory } from '../../types/marketplace'
import { BrowseCategoryNav } from './BrowseCategoryNav'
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
  const [searchParams] = useSearchParams()
  const [preferredLocation] = useLocationPreference()
  const query = searchParams.get('q')?.trim() ?? ''
  const selectedLocation = getLocationFromParams(
    searchParams.get('location'),
    preferredLocation,
  )
  const listings = category
    ? featuredRentals.filter(
        (listing) => listing.categorySlug === category.slug,
      )
    : featuredRentals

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
            : 'Discover useful everyday items from people nearby. Browse the current sample collection and compare rental details.'}
        </p>

        {(query || selectedLocation) && (
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-y border-border py-4 text-sm text-muted-text">
            {query && (
              <p>
                Search context:{' '}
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
        )}
      </header>

      <div className="mt-8">
        <BrowseCategoryNav activeCategorySlug={category?.slug} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <BrowseFilterSidebar selectedLocation={selectedLocation} />

        <div className="min-w-0">
          <BrowseToolbar resultCount={listings.length} />
          <div className="mt-6">
            <BrowseRentalGrid listings={listings} />
          </div>
        </div>
      </div>
    </section>
  )
}
