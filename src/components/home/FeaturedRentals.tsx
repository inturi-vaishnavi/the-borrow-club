import { SearchX } from 'lucide-react'
import type { MarketplaceListing } from '../../types/marketplace'
import { ProductCard } from '../ProductCard'
import { Button } from '../ui/Button'

interface FeaturedRentalsProps {
  items: MarketplaceListing[]
  query: string
  selectedCategory: string | null
  onResetFilters: () => void
}

export function FeaturedRentals({
  items,
  query,
  selectedCategory,
  onResetFilters,
}: FeaturedRentalsProps) {
  const hasActiveFilters = query.trim().length > 0 || selectedCategory !== null

  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="border-b border-forest/10"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="explore-heading"
            className="font-serif text-3xl text-forest sm:text-4xl"
          >
            {hasActiveFilters
              ? 'Matching rentals in Hyderabad'
              : 'Featured rentals in Hyderabad'}
          </h2>
          <Button
            variant="outline"
            size="sm"
            disabled={!hasActiveFilters}
            onClick={onResetFilters}
            className="inline-flex"
          >
            Clear filters
          </Button>
        </div>

        <p aria-live="polite" className="mt-3 text-sm text-forest/65">
          {items.length} {items.length === 1 ? 'rental' : 'rentals'} found
        </p>

        {items.length > 0 ? (
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {items.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        ) : (
          <div className="mt-7 rounded-card border border-forest/10 bg-cream-strong/45 px-5 py-12 text-center">
            <SearchX
              aria-hidden="true"
              className="mx-auto size-8 text-forest/55"
            />
            <h3 className="mt-4 font-serif text-xl font-semibold text-forest">
              No rentals match those filters
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-forest/65">
              Try a broader search or clear your category selection to see every
              Hyderabad rental.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={onResetFilters}
              className="mt-5"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
