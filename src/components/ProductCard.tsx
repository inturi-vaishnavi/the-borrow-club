import { MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import listingImageFallback from '../assets/listing-image-fallback.svg'
import { categories } from '../data/categories'
import type { MarketplaceListing } from '../types/marketplace'
import { Badge } from './ui/Badge'
import { Card } from './ui/Card'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

interface ProductCardProps extends MarketplaceListing {
  to?: string
  state?: { from: string }
}

export function ProductCard({ to, state, ...listing }: ProductCardProps) {
  const firstImage = listing.images[0]
  const categoryName =
    categories.find((category) => category.slug === listing.categorySlug)
      ?.name ?? listing.categorySlug

  const card = (
    <article aria-label={listing.title}>
      <Card className="h-full overflow-hidden bg-surface">
        <img
          src={firstImage?.url ?? listingImageFallback}
          alt={firstImage?.alt ?? listing.title}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover"
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = listingImageFallback
          }}
        />
        <div className="p-5 sm:p-6">
          <Badge className="hidden sm:inline-flex">{categoryName}</Badge>
          <h3 className="mt-0 font-serif text-base font-semibold leading-5 text-primary sm:mt-4 sm:text-lg">
            {listing.title}
          </h3>
          <div className="mt-3 flex flex-col gap-2 sm:mt-4">
            <p className="text-sm text-text/70">
              <span className="font-semibold text-primary">
                {currencyFormatter.format(listing.dailyPriceInr)}
              </span>{' '}
              / day
            </p>
            <p className="flex items-center gap-1 text-xs text-muted-text">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              <span>{listing.locality}</span>
            </p>
          </div>
        </div>
      </Card>
    </article>
  )

  return to ? (
    <Link to={to} state={state} className="block">
      {card}
    </Link>
  ) : (
    card
  )
}
