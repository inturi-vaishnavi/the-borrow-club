import type { MarketplaceListing } from '../../types/marketplace'
import { ProductCard } from '../ProductCard'

interface BrowseRentalGridProps {
  listings: MarketplaceListing[]
}

export function BrowseRentalGrid({ listings }: BrowseRentalGridProps) {
  if (listings.length === 0) {
    return (
      <div className="border-y border-border py-12 text-center">
        <h2 className="font-serif text-2xl text-primary">
          No rentals in this category yet
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted-text">
          Try All Items to see the current sample rentals.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((listing) => (
        <ProductCard
          key={listing.id}
          {...listing}
          to={`/item/${listing.id}`}
        />
      ))}
    </div>
  )
}
