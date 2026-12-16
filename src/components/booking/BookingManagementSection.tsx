import { useState } from 'react'
import { RentalRequestCard } from './RentalRequestCard'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { useRentalRequests } from '../../hooks/useRentalRequests'
import { useRentalRequestsStorageStatus } from '../../hooks/useRentalRequests'
import {
  useUserListings,
  useUserListingsStorageStatus,
} from '../../hooks/useUserListings'
import {
  createOwnerExampleRequest,
  getLocalDateString,
  transitionRentalRequest,
} from '../../lib/rentalRequests'
import { DEMO_OWNER_ID } from '../../lib/userListings'
import type { RentalRequest, RentalRequestStatus } from '../../types/rentalRequest'

type BookingView = 'upcoming' | 'active' | 'past' | 'cancelled'

const bookingViews: { id: BookingView; label: string }[] = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'active', label: 'Active' },
  { id: 'past', label: 'Past' },
  { id: 'cancelled', label: 'Cancelled' },
]

function isInBookingView(
  request: RentalRequest,
  view: BookingView,
  today: string,
) {
  if (view === 'cancelled') return request.status === 'cancelled'
  if (view === 'active') {
    if (
      request.status === 'active' ||
      request.status === 'overdue' ||
      request.status === 'disputed'
    ) {
      return true
    }

    return (
      request.status === 'approved' &&
      request.pickupDate <= today &&
      request.returnDate >= today
    )
  }
  if (view === 'upcoming') {
    return (
      (request.status === 'pending-owner-approval' ||
        request.status === 'approved') &&
      request.returnDate >= today &&
      request.pickupDate >= today
    )
  }

  return (
    request.status === 'returned' ||
    request.status === 'declined' ||
    ((request.status === 'pending-owner-approval' ||
      request.status === 'approved') &&
      request.returnDate < today)
  )
}

function BookingViewTabs({
  value,
  onChange,
  idPrefix,
}: {
  value: BookingView
  onChange: (view: BookingView) => void
  idPrefix: string
}) {
  return (
    <div
      role="group"
      aria-label="Filter booking records"
      className="mt-5 flex flex-wrap gap-2"
    >
      {bookingViews.map((view) => (
        <button
          key={view.id}
          id={`${idPrefix}-${view.id}`}
          type="button"
          aria-pressed={value === view.id}
          onClick={() => onChange(view.id)}
          className={`min-h-10 rounded-pill border px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
            value === view.id
              ? 'border-primary bg-primary text-background'
              : 'border-border bg-surface text-primary hover:border-primary/40'
          }`}
        >
          {view.label}
        </button>
      ))}
    </div>
  )
}

export function BookingManagementSection() {
  const requests = useRentalRequests()
  const requestStorageStatus = useRentalRequestsStorageStatus()
  const listings = useUserListings().filter(
    (record) => record.ownerId === DEMO_OWNER_ID,
  )
  const listingStorageStatus = useUserListingsStorageStatus()
  const [renterView, setRenterView] = useState<BookingView>('upcoming')
  const [ownerView, setOwnerView] = useState<BookingView>('upcoming')
  const [selectedListingId, setSelectedListingId] = useState(
    listings[0]?.listing.id ?? '',
  )
  const [statusMessage, setStatusMessage] = useState('')
  const today = getLocalDateString()
  const renterRequests = requests.filter(
    (request) => request.source === 'renter-submitted',
  )
  const ownerListingIds = new Set(
    listings.map((record) => record.listing.id),
  )
  const ownerRequests = requests.filter(
    (request) =>
      request.source === 'owner-demo-example' &&
      ownerListingIds.has(request.listingId),
  )
  const unrelatedOwnerExamples = requests.filter(
    (request) =>
      request.source === 'owner-demo-example' &&
      !ownerListingIds.has(request.listingId),
  )
  const selectedListing = listings.find(
    (record) => record.listing.id === selectedListingId,
  )
  const hasPendingExample = ownerRequests.some(
    (request) =>
      request.listingId === selectedListingId &&
      request.status === 'pending-owner-approval',
  )

  const transitionRequest = (
    requestId: string,
    status: RentalRequestStatus,
  ) => {
    if (requestStorageStatus !== 'ready') {
      setStatusMessage(
        'Saved request data is not fully readable. No changes were saved to avoid overwriting existing data.',
      )
      return
    }

    const request = requests.find((record) => record.id === requestId)
    if (!request) {
      setStatusMessage('That demo request is no longer available.')
      return
    }

    const isOwnedExample =
      request.source === 'owner-demo-example' &&
      ownerListingIds.has(request.listingId)
    const isOwnerDecision = status === 'approved' || status === 'declined'
    let canManage = request.source === 'renter-submitted' || isOwnedExample
    if (isOwnerDecision) canManage = isOwnedExample
    if (status === 'cancelled') {
      canManage = request.source === 'renter-submitted'
    }

    if (!canManage) {
      setStatusMessage(
        'This demo profile cannot change a request for another illustrative owner.',
      )
      return
    }

    const result = transitionRentalRequest(requestId, status)
    if (!result) {
      setStatusMessage(
        'That status change is not available for this demo request.',
      )
      return
    }

    const message =
      status === 'approved'
        ? 'Simulated owner approval recorded.'
        : status === 'declined'
          ? 'Simulated decline recorded.'
          : status === 'cancelled'
            ? 'Demo request cancelled.'
            : status === 'active'
              ? 'Demo rental marked active.'
              : status === 'returned'
                ? 'Demo rental marked returned.'
                : status === 'overdue'
                  ? 'Demo request flagged overdue; this is not a finding of theft or fault.'
                  : 'Demo dispute recorded without deciding fault.'

    setStatusMessage(
      result.storedLocally
        ? `${message} Saved only in this browser; no person was notified.`
        : `${message} Available only for this page session because browser storage failed.`,
    )
  }

  const createOwnerExample = () => {
    if (
      requestStorageStatus !== 'ready' ||
      !selectedListing ||
      selectedListing.status !== 'active'
    ) {
      return
    }
    const result = createOwnerExampleRequest(selectedListing.listing)
    setStatusMessage(
      result.storedLocally
        ? 'Illustrative incoming request created locally. No renter was notified and no booking or payment occurred.'
        : 'Illustrative request created for this page session only; browser storage was unavailable.',
    )
  }

  const filteredRenterRequests = renterRequests.filter((request) =>
    isInBookingView(request, renterView, today),
  )
  const filteredOwnerRequests = ownerRequests.filter((request) =>
    isInBookingView(request, ownerView, today),
  )

  return (
    <section aria-labelledby="booking-management-heading">
      <h2
        id="booking-management-heading"
        className="font-serif text-2xl text-primary"
      >
        Booking management
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted-text">
        These are browser-local request demonstrations, not server bookings.
        Owner approval and status updates are simulated; no notifications,
        payments, or deposit collection occur.
      </p>

      <Card className="mt-5 p-6 sm:p-8">
        <h3 className="font-serif text-xl text-primary">
          My renter requests and bookings
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-text">
          Pending requests are not confirmed bookings. Past includes returned
          items, declined requests, and requests whose displayed period has
          passed; the status remains visible and is not changed automatically.
        </p>
        <BookingViewTabs
          value={renterView}
          onChange={setRenterView}
          idPrefix="renter-bookings"
        />
        {filteredRenterRequests.length > 0 ? (
          <div className="mt-5 space-y-4">
            {filteredRenterRequests.map((request) => (
              <RentalRequestCard
                key={request.id}
                request={request}
                perspective="renter"
                canManageRequest={
                  request.source === 'renter-submitted' &&
                  requestStorageStatus === 'ready'
                }
                onTransition={transitionRequest}
              />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-lg border border-dashed border-border p-5 text-sm leading-6 text-muted-text">
            {requestStorageStatus === 'ready'
              ? `No ${renterView} renter requests or bookings in this browser demo.`
              : 'Saved renter request data could not be fully confirmed. This is not a confirmed empty history.'}
          </p>
        )}
      </Card>

      <Card className="mt-5 p-6 sm:p-8">
        <h3 className="font-serif text-xl text-primary">
          Requests for my listings
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-text">
          Incoming examples are associated only with listings created by this
          demo profile. Each is explicitly illustrative and does not represent
          a real renter or confirmed availability.
        </p>
        {listings.length > 0 ? (
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
            <label
              htmlFor="managed-owner-listing"
              className="flex-1 text-sm font-semibold text-primary"
            >
              Demo listing
              <select
                id="managed-owner-listing"
                value={selectedListingId}
                onChange={(event) => setSelectedListingId(event.target.value)}
                className="mt-2 min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm font-normal text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
              >
                {listings.map((record) => (
                  <option key={record.listing.id} value={record.listing.id}>
                    {record.listing.title}
                    {record.status === 'paused' ? ' (paused)' : ''}
                  </option>
                ))}
              </select>
            </label>
            <Button
              type="button"
              variant="outline"
              disabled={
                !selectedListing ||
                selectedListing.status !== 'active' ||
                hasPendingExample ||
                requestStorageStatus !== 'ready'
              }
              onClick={createOwnerExample}
            >
              {requestStorageStatus !== 'ready'
                ? 'Request data unavailable'
                : selectedListing?.status === 'paused'
                ? 'Reactivate listing first'
                : hasPendingExample
                  ? 'Pending example exists'
                  : 'Create illustrative incoming request'}
            </Button>
          </div>
        ) : (
          <p className="mt-4 rounded-lg border border-dashed border-border p-5 text-sm leading-6 text-muted-text">
            {listingStorageStatus === 'ready'
              ? 'Create a local listing first to see the owner-side booking management example. Existing sample listings belong to separate illustrative owners.'
              : 'Saved listing data could not be fully confirmed. Owner actions are unavailable until the local listing data can be read safely.'}
          </p>
        )}
        {listings.length > 0 && (
          <>
            <BookingViewTabs
              value={ownerView}
              onChange={setOwnerView}
              idPrefix="owner-bookings"
            />
            {filteredOwnerRequests.length > 0 ? (
              <div className="mt-5 space-y-4">
                {filteredOwnerRequests.map((request) => (
                  <RentalRequestCard
                    key={request.id}
                    request={request}
                    perspective="owner"
                    canManageRequest={
                      ownerListingIds.has(request.listingId) &&
                      requestStorageStatus === 'ready' &&
                      listingStorageStatus === 'ready'
                    }
                    onTransition={transitionRequest}
                  />
                ))}
              </div>
            ) : (
              <p className="mt-5 rounded-lg border border-dashed border-border p-5 text-sm leading-6 text-muted-text">
                {requestStorageStatus === 'ready' &&
                listingStorageStatus === 'ready'
                  ? `No ${ownerView} owner requests or bookings for your demo listings.`
                  : 'Saved owner request or listing data could not be fully confirmed. This is not a confirmed empty history.'}
              </p>
            )}
          </>
        )}
      </Card>

      {unrelatedOwnerExamples.length > 0 && (
        <Card className="mt-5 p-6 sm:p-8">
          <h3 className="font-serif text-xl text-primary">
            Other illustrative owner examples
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted-text">
            Preserved from the earlier demo workflow. These requests concern
            sample listings owned by other illustrative users and are not part
            of this profile’s owner bookings.
          </p>
          <div className="mt-5 space-y-4">
            {unrelatedOwnerExamples.map((request) => (
              <RentalRequestCard
                key={request.id}
                request={request}
                perspective="owner"
                canManageRequest={false}
                onTransition={transitionRequest}
              />
            ))}
          </div>
        </Card>
      )}

      <p aria-live="polite" className="mt-4 min-h-6 text-sm text-muted-text">
        {statusMessage}
      </p>
    </section>
  )
}
