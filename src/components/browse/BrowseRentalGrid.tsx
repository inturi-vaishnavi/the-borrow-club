import { Link, useLocation } from 'react-router-dom'
import type { MarketplaceListing } from '../../types/marketplace'
import { ProductCard } from '../ProductCard'

interface BrowseRentalGridProps {
  listings: MarketplaceListing[]
  onClearFilters: () => void
}

export function BrowseRentalGrid({
  listings,
  onClearFilters,
}: BrowseRentalGridProps) {
  const location = useLocation()

  if (listings.length === 0) {
    return (
      <div className="border-y border-border py-12 text-center">
        <h2 className="font-serif text-2xl text-primary">
          No rentals match these filters
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted-text">
          Try adjusting your search or clearing the active filters. This
          collection currently contains a small set of sample listings.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onClearFilters}
            className="min-h-11 rounded-pill bg-primary px-5 text-sm font-semibold text-background hover:bg-primary-soft"
          >
            Clear filters
          </button>
          <Link
            to="/browse"
            className="inline-flex min-h-11 items-center rounded-pill border border-border px-5 text-sm font-semibold text-primary hover:border-primary/40"
          >
            Browse all items
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((listing) => (
        <ProductCard
          key={listing.id}
          {...listing}
          to={`/item/${listing.id}${location.search}`}
          state={{ from: `${location.pathname}${location.search}` }}
        />
      ))}
    </div>
  )
}
