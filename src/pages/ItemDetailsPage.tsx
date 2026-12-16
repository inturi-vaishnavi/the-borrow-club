import { useState } from 'react'
import {
  ArrowLeft,
  ImageOff,
  MapPin,
  ShieldAlert,
} from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { RentalRequestFlow } from '../components/booking/RentalRequestFlow'
import { ProductCard } from '../components/ProductCard'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { categories } from '../data/categories'
import { featuredRentals } from '../data/marketplace'
import { useUserListings } from '../hooks/useUserListings'
import type { ListingImage, MarketplaceListing } from '../types/marketplace'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function getBrowseReturnPath(state: unknown, search: string): string {
  if (typeof state === 'object' && state !== null && 'from' in state) {
    const from = state.from

    if (typeof from === 'string') {
      if (from === '/browse' || from.startsWith('/browse?')) return from

      const [pathname] = from.split('?')
      const categorySlug = pathname?.startsWith('/categories/')
        ? pathname.slice('/categories/'.length)
        : ''

      if (categories.some((category) => category.slug === categorySlug)) {
        return from
      }
    }
  }

  return `/browse${search}`
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase() ?? '')
    .join('')
}

function ItemImageGallery({
  images,
  title,
}: {
  images: ListingImage[]
  title: string
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [failedImages, setFailedImages] = useState<Set<number>>(() => new Set())
  const activeImage = images[activeImageIndex]
  const imageFailed =
    !activeImage || failedImages.has(activeImageIndex) || !activeImage.url

  return (
    <section aria-label={`${title} photos`}>
      <div className="relative flex aspect-[4/3] min-h-64 items-center justify-center overflow-hidden rounded-card border border-border bg-warm-linen/55 sm:min-h-96">
        {imageFailed ? (
          <div className="flex flex-col items-center gap-3 px-6 text-center text-muted-text">
            <ImageOff aria-hidden="true" className="size-8" />
            <p className="text-sm font-medium">Photograph unavailable</p>
            <p className="text-xs">No substitute product image is shown.</p>
          </div>
        ) : (
          <img
            src={activeImage.url}
            alt={activeImage.alt || title}
            className="h-full w-full object-cover"
            fetchPriority="high"
            onError={() =>
              setFailedImages((previous) => {
                const next = new Set(previous)
                next.add(activeImageIndex)
                return next
              })
            }
          />
        )}
        {images.length > 1 && (
          <p className="absolute bottom-4 right-4 rounded-pill bg-primary/90 px-3 py-1 text-xs font-medium text-background">
            {activeImageIndex + 1} / {images.length}
          </p>
        )}
      </div>

      {images.length > 1 && (
        <div
          role="group"
          aria-label="Choose a product photo"
          className="mt-3 flex gap-3 overflow-x-auto pb-1"
        >
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              onClick={() => setActiveImageIndex(index)}
              aria-label={`View photo ${index + 1} of ${images.length}`}
              aria-pressed={activeImageIndex === index}
              className={`size-20 shrink-0 overflow-hidden rounded-lg border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                activeImageIndex === index
                  ? 'border-primary'
                  : 'border-border'
              }`}
            >
              {failedImages.has(index) || !image.url ? (
                  <span className="flex h-full w-full items-center justify-center bg-warm-linen/55 text-muted-text">
                    <ImageOff aria-hidden="true" className="size-5" />
                  </span>
              ) : (
                  <img
                    src={image.url}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                    onError={() =>
                      setFailedImages((previous) => {
                        const next = new Set(previous)
                        next.add(index)
                        return next
                      })
                    }
                  />
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  )
}

function MissingItem({ browsePath }: { browsePath: string }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-dusty-rose">
        Item not found
      </p>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-primary sm:text-5xl">
        This listing isn’t available.
      </h1>
      <p className="mt-5 text-base leading-7 text-muted-text">
        We couldn’t find an item with that listing ID. Browse the available
        sample rentals to find something else.
      </p>
      <Link
        to={browsePath}
        className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-pill bg-primary px-5 text-sm font-semibold text-background hover:bg-primary-soft"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to Browse
      </Link>
    </section>
  )
}

function ListingSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="border-t border-border py-6 sm:py-8">
      <h2 className="font-serif text-2xl text-primary">{title}</h2>
      <div className="mt-4 text-sm leading-6 text-text/85">{children}</div>
    </section>
  )
}

function AvailabilityNote({ listing }: { listing: MarketplaceListing }) {
  const unavailableRanges = listing.availability.unavailableDateRanges

  if (unavailableRanges.length === 0) {
    return (
      <p>
        No unavailable date ranges are listed in this demo data. This does not
        confirm availability for any specific date.
      </p>
    )
  }

  return (
    <div>
      <p>Unavailable dates recorded for this listing:</p>
      <ul className="mt-3 list-disc space-y-1 pl-5">
        {unavailableRanges.map((range) => (
          <li key={`${range.startDate}-${range.endDate}`}>
            {range.startDate} to {range.endDate}
          </li>
        ))}
      </ul>
      <p className="mt-3">
        Dates outside these ranges are not guaranteed to be available.
      </p>
    </div>
  )
}

export function ItemDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const location = useLocation()
  const userListingRecords = useUserListings()
  const userListingRecord = userListingRecords.find(
    (record) => record.listing.id === id,
  )
  const listing =
    featuredRentals.find((item) => item.id === id) ??
    userListingRecord?.listing
  const browsePath = getBrowseReturnPath(location.state, location.search)

  if (!listing) return <MissingItem browsePath={browsePath} />

  const category = categories.find(
    (item) => item.slug === listing.categorySlug,
  )
  const similarListings = featuredRentals
    .concat(
      userListingRecords
        .filter((record) => record.status === 'active')
        .map((record) => record.listing),
    )
    .filter(
      (item) =>
        item.categorySlug === listing.categorySlug && item.id !== listing.id,
    )
    .slice(0, 3)
  const ownerHasRating =
    typeof listing.owner.rating === 'number' &&
    Number.isFinite(listing.owner.rating)

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <Link
        to={browsePath}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to results
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(22rem,0.85fr)] lg:gap-12">
        <ItemImageGallery
          key={listing.id}
          images={listing.images}
          title={listing.title}
        />

        <section aria-labelledby="item-title" className="lg:py-2">
          <div className="flex flex-wrap items-center gap-2">
            {category && <Badge>{category.name}</Badge>}
            <Badge tone="warm">{listing.condition}</Badge>
          </div>
          <h1
            id="item-title"
            className="mt-4 font-serif text-4xl leading-tight text-primary sm:text-5xl"
          >
            {listing.title}
          </h1>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-text">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            {listing.locality}, {listing.city}
          </p>

          <div className="mt-7 border-y border-border py-5">
            <p className="text-sm text-muted-text">Rental price</p>
            <p className="mt-1 text-3xl font-semibold text-primary">
              {currencyFormatter.format(listing.dailyPriceInr)}
              <span className="ml-1 text-base font-normal text-muted-text">
                / day
              </span>
            </p>
            <p className="mt-4 text-sm text-text">
              Security deposit:{' '}
              <span className="font-semibold text-primary">
                {currencyFormatter.format(listing.securityDepositInr)}
              </span>
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-text">
              The deposit is a separate amount stated for this listing; no
              insurance or guaranteed compensation is implied.
            </p>
          </div>

          {userListingRecord?.status === 'paused' ? (
            <Card className="mt-6 border-border p-5 shadow-none">
              <p className="font-semibold text-primary">
                This local demo listing is paused.
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-text">
                It is not shown in Browse and cannot receive rental requests
                until reactivated by its demo owner.
              </p>
            </Card>
          ) : (
            <RentalRequestFlow listing={listing} />
          )}
        </section>
      </div>

      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div>
          {(listing.brand || listing.model || listing.existingDamage) && (
            <ListingSection title="Item details">
              <dl className="space-y-3">
                {(listing.brand || listing.model) && (
                  <div>
                    <dt className="text-muted-text">Brand and model</dt>
                    <dd className="font-medium text-primary">
                      {[listing.brand, listing.model].filter(Boolean).join(' · ')}
                    </dd>
                  </div>
                )}
                {listing.existingDamage && (
                  <div>
                    <dt className="text-muted-text">
                      Existing damage disclosure (owner-provided)
                    </dt>
                    <dd className="font-medium text-primary">
                      {listing.existingDamage}
                    </dd>
                  </div>
                )}
              </dl>
            </ListingSection>
          )}
          <ListingSection title="About this item">
            <p>{listing.description}</p>
          </ListingSection>

          <ListingSection title="Included accessories">
            {listing.includedAccessories.length > 0 ? (
              <ul className="list-disc space-y-2 pl-5">
                {listing.includedAccessories.map((accessory) => (
                  <li key={accessory}>{accessory}</li>
                ))}
              </ul>
            ) : (
              <p>No accessories are specified for this listing.</p>
            )}
          </ListingSection>

          <ListingSection title="Rental terms">
            <p>
              Minimum rental duration:{' '}
              <span className="font-semibold text-primary">
                {listing.minimumRentalDays}{' '}
                {listing.minimumRentalDays === 1 ? 'day' : 'days'}
              </span>
            </p>
            {listing.rentalTerms.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {listing.rentalTerms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            )}
            <div className="mt-5 border-t border-border pt-5">
              <h3 className="font-semibold text-primary">
                Availability information
              </h3>
              <div className="mt-2">
                <AvailabilityNote listing={listing} />
              </div>
            </div>
          </ListingSection>

          <ListingSection title="Before arranging a handover">
            <div className="flex gap-3">
              <ShieldAlert
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-primary"
              />
              <ul className="list-disc space-y-2 pl-5">
                <li>Rental requests require owner approval.</li>
                <li>
                  Sending a request does not mean a booking is confirmed.
                </li>
                <li>
                  Document the item’s condition and included accessories
                  together at handover.
                </li>
                <li>
                  Do not assume platform protection, insurance, guaranteed
                  refunds or compensation.
                </li>
              </ul>
            </div>
          </ListingSection>
        </div>

        <aside className="lg:pt-8">
          <Card className="p-5 shadow-none sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dusty-rose">
              Owner information
            </p>
            <div className="mt-5 flex items-center gap-4">
              {listing.owner.profileImageUrl ? (
                <img
                  src={listing.owner.profileImageUrl}
                  alt=""
                  className="size-14 rounded-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex size-14 items-center justify-center rounded-full bg-powder-blue/55 font-serif text-lg text-primary"
                >
                  {getInitials(listing.owner.name)}
                </div>
              )}
              <div>
                <h2 className="font-semibold text-primary">
                  {listing.owner.name}
                </h2>
                <p className="mt-1 text-sm text-muted-text">
                  {listing.owner.locality}
                </p>
              </div>
            </div>
            <p className="mt-5 border-t border-border pt-4 text-xs leading-5 text-muted-text">
              Owner details shown here are illustrative demo data.
            </p>
            {ownerHasRating && (
              <p className="mt-3 text-sm text-text">
                Owner rating: {listing.owner.rating}
                {typeof listing.owner.reviewCount === 'number' &&
                  ` (${listing.owner.reviewCount} ${
                    listing.owner.reviewCount === 1 ? 'review' : 'reviews'
                  })`}
              </p>
            )}
          </Card>
        </aside>
      </div>

      {similarListings.length > 0 && (
        <section className="mt-12 border-t border-border pt-8 sm:mt-16 sm:pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dusty-rose">
                Keep exploring
              </p>
              <h2 className="mt-2 font-serif text-3xl text-primary">
                More in {category?.name ?? 'this category'}
              </h2>
            </div>
            {category && (
              <Link
                to={`/categories/${category.slug}${location.search}`}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline"
              >
                View category
              </Link>
            )}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similarListings.map((similarListing) => (
              <ProductCard
                key={similarListing.id}
                {...similarListing}
                to={`/item/${similarListing.id}${location.search}`}
                state={{ from: browsePath }}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
