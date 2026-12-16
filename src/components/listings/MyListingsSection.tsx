import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductCard } from '../ProductCard'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import {
  useUserListings,
  useUserListingsStorageStatus,
} from '../../hooks/useUserListings'
import {
  DEMO_OWNER_ID,
  removeUserListing,
  transitionUserListing,
  type UserListingStatus,
} from '../../lib/userListings'

export function MyListingsSection() {
  const records = useUserListings().filter(
    (record) => record.ownerId === DEMO_OWNER_ID,
  )
  const storageStatus = useUserListingsStorageStatus()
  const [statusMessage, setStatusMessage] = useState('')

  const handleStatusChange = (
    listingId: string,
    status: UserListingStatus,
  ) => {
    const result = transitionUserListing(listingId, status)
    if (!result.ok) {
      setStatusMessage(
        result.reason === 'storage-error'
          ? 'The listing status could not be saved in this browser.'
          : 'That listing could not be changed. Refresh My Listings and try again.',
      )
      return
    }

    setStatusMessage(
      status === 'paused'
        ? 'Listing paused in the local demo. It no longer appears in Browse.'
        : 'Listing reactivated in the local demo and appears in Browse.',
    )
  }

  const handleDelete = (listingId: string, title: string) => {
    const confirmed = window.confirm(
      `Delete “${title}” from this browser's demo listings? This removes the saved local listing and cannot be undone.`,
    )
    if (!confirmed) return

    const result = removeUserListing(listingId)
    setStatusMessage(
      result.ok
        ? 'Listing deleted from this browser’s demo data.'
        : 'The listing could not be deleted. No saved data was removed.',
    )
  }

  return (
    <section aria-labelledby="my-listings-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="my-listings-heading"
            className="font-serif text-2xl text-primary"
          >
            My Listings
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-text">
            These are listings created by the current illustrative demo
            profile. Active listings appear in this browser’s Browse results;
            they have not been independently verified, reviewed, or approved.
          </p>
        </div>
        <Link
          to="/list-item"
          className="inline-flex min-h-11 items-center rounded-pill bg-primary px-5 text-sm font-semibold text-background hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          List a new item
        </Link>
      </div>

      {records.length > 0 ? (
        <div className="mt-5 space-y-5">
          {records.map((record) => (
            <Card
              key={record.listing.id}
              className="grid gap-4 p-4 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] sm:gap-6 sm:p-5"
            >
              <div>
                <ProductCard
                  {...record.listing}
                  to={`/item/${record.listing.id}`}
                />
              </div>
              <div className="flex min-w-0 flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={record.status === 'active' ? 'sage' : 'warm'}>
                    {record.status === 'active'
                      ? 'Active · local demo'
                      : 'Paused'}
                  </Badge>
                  {record.listing.subcategorySlug && (
                    <Badge tone="linen">{record.listing.subcategorySlug}</Badge>
                  )}
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-text">
                  {record.status === 'active'
                    ? 'Visible in local Browse and category results. This does not mean the listing is available on a real marketplace.'
                    : 'Hidden from Browse and category results until reactivated.'}
                </p>
                <p className="mt-2 text-xs leading-5 text-muted-text">
                  Saved only in this browser. No platform moderation or
                  ownership verification has taken place.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link
                    to={`/item/${record.listing.id}`}
                    className="inline-flex min-h-10 items-center rounded-pill border border-border px-4 text-sm font-semibold text-primary hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    View details
                  </Link>
                  <Link
                    to={`/list-item?edit=${encodeURIComponent(record.listing.id)}`}
                    className="inline-flex min-h-10 items-center rounded-pill border border-border px-4 text-sm font-semibold text-primary hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Edit listing
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={storageStatus !== 'ready'}
                    onClick={() =>
                      handleStatusChange(
                        record.listing.id,
                        record.status === 'active' ? 'paused' : 'active',
                      )
                    }
                  >
                    {record.status === 'active' ? 'Pause listing' : 'Reactivate'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={storageStatus !== 'ready'}
                    className="border-dusty-rose/50 text-dusty-rose hover:bg-dusty-rose/5"
                    onClick={() =>
                      handleDelete(record.listing.id, record.listing.title)
                    }
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : storageStatus === 'ready' ? (
        <Card className="mt-5 p-6 text-center sm:p-8">
          <h3 className="font-serif text-xl text-primary">
            No demo listings yet
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted-text">
            Create a locally saved listing to see it here and in Browse.
          </p>
          <Link
            to="/list-item"
            className="mt-5 inline-flex min-h-11 items-center rounded-pill bg-primary px-5 text-sm font-semibold text-background hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Create your first listing
          </Link>
        </Card>
      ) : (
        <Card className="mt-5 p-6 text-center sm:p-8">
          <h3 className="font-serif text-xl text-primary">
            Saved listings could not be confirmed
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted-text">
            This is not a confirmed empty listing state. Existing browser data
            was left unchanged to avoid overwriting records that could not be
            safely read.
          </p>
        </Card>
      )}
      <p aria-live="polite" className="mt-4 min-h-6 text-sm text-muted-text">
        {statusMessage}
      </p>
    </section>
  )
}
