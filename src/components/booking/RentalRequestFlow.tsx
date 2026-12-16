import { useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'
import type { MarketplaceListing } from '../../types/marketplace'
import { DEMO_PROFILE } from '../../data/demoProfile'
import {
  addDaysToDate,
  calculateRentalDays,
  createRentalRequest,
  getLocalDateString,
  isValidDateString,
} from '../../lib/rentalRequests'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

interface RentalRequestFlowProps {
  listing: MarketplaceListing
}

function getDateError(
  pickupDate: string,
  returnDate: string,
  minimumRentalDays: number,
) {
  if (!pickupDate || !returnDate) {
    return 'Choose both a pickup date and a return date.'
  }

  if (!isValidDateString(pickupDate) || !isValidDateString(returnDate)) {
    return 'Enter valid calendar dates.'
  }

  if (pickupDate < getLocalDateString()) {
    return 'Pickup date cannot be in the past.'
  }

  const rentalDays = calculateRentalDays(pickupDate, returnDate)
  if (rentalDays === null) {
    return 'Return date must be after the pickup date.'
  }

  if (rentalDays < minimumRentalDays) {
    return `This listing requires a minimum rental of ${minimumRentalDays} ${
      minimumRentalDays === 1 ? 'day' : 'days'
    }.`
  }

  return ''
}

export function RentalRequestFlow({ listing }: RentalRequestFlowProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [hasAcknowledgedTerms, setHasAcknowledgedTerms] = useState(false)
  const [showValidation, setShowValidation] = useState(false)
  const [submittedRequest, setSubmittedRequest] = useState<{
    id: string
    pickupDate: string
    returnDate: string
    rentalDays: number
    estimatedTotalInr: number
    securityDepositInr: number
    storedLocally: boolean
  } | null>(null)

  const rentalDays = calculateRentalDays(pickupDate, returnDate)
  const estimatedTotal =
    rentalDays === null ? null : rentalDays * listing.dailyPriceInr
  const dateError = getDateError(
    pickupDate,
    returnDate,
    listing.minimumRentalDays,
  )
  const minimumReturnDate = pickupDate
    ? addDaysToDate(pickupDate, listing.minimumRentalDays)
    : addDaysToDate(getLocalDateString(), listing.minimumRentalDays)
  const acknowledgementError = showValidation && !hasAcknowledgedTerms

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setShowValidation(true)
    if (dateError || !hasAcknowledgedTerms || rentalDays === null) return

    const result = createRentalRequest({
      source: 'renter-submitted',
      listingId: listing.id,
      listingTitle: listing.title,
      renterDisplayName: DEMO_PROFILE.name,
      ownerDisplayName: listing.owner.name,
      pickupDate,
      returnDate,
      rentalDays,
      dailyPriceInr: listing.dailyPriceInr,
      estimatedTotalInr: rentalDays * listing.dailyPriceInr,
      securityDepositInr: listing.securityDepositInr,
    })

    setSubmittedRequest({
      id: result.request.id,
      pickupDate: result.request.pickupDate,
      returnDate: result.request.returnDate,
      rentalDays: result.request.rentalDays,
      estimatedTotalInr: result.request.estimatedTotalInr,
      securityDepositInr: result.request.securityDepositInr,
      storedLocally: result.storedLocally,
    })
  }

  if (submittedRequest) {
    return (
      <Card
        aria-live="polite"
        className="mt-6 border-primary/15 p-5 shadow-none sm:p-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 text-primary"
          />
          <div>
            <h2 className="font-serif text-xl text-primary">
              Request submitted — awaiting owner approval.
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-text">
              This is a local demonstration only. No request was sent to an
              owner, no booking is confirmed, and no payment or deposit was
              collected.
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-sm">
              <div>
                <dt className="text-muted-text">Request ID</dt>
                <dd className="mt-1 break-all font-medium text-primary">
                  {submittedRequest.id}
                </dd>
              </div>
              <div>
                <dt className="text-muted-text">Rental period</dt>
                <dd className="mt-1 font-medium text-primary">
                  {submittedRequest.pickupDate} to {submittedRequest.returnDate}
                </dd>
              </div>
              <div>
                <dt className="text-muted-text">Rental duration</dt>
                <dd className="mt-1 font-medium text-primary">
                  {submittedRequest.rentalDays}{' '}
                  {submittedRequest.rentalDays === 1 ? 'day' : 'days'}
                </dd>
              </div>
              <div>
                <dt className="text-muted-text">Estimated rental cost</dt>
                <dd className="mt-1 font-medium text-primary">
                  {currencyFormatter.format(submittedRequest.estimatedTotalInr)}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-muted-text">Stated deposit (separate)</dt>
                <dd className="mt-1 font-medium text-primary">
                  {currencyFormatter.format(submittedRequest.securityDepositInr)}
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-5 text-muted-text">
              {submittedRequest.storedLocally
                ? 'This illustrative request is saved only in this browser, not on a server.'
                : 'Browser storage was unavailable; this request is only present in the current page session.'}
            </p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div className="mt-6">
      {!isOpen && (
        <div>
          <Button
            type="button"
            size="lg"
            onClick={() => setIsOpen(true)}
            aria-expanded={isOpen}
            aria-controls={`rental-request-${listing.id}`}
          >
            Request to Rent
          </Button>
          <p className="mt-3 text-xs leading-5 text-muted-text">
            Demo only: this will create a local request for owner approval. It
            will not reserve the item or start a real booking.
          </p>
        </div>
      )}

      {isOpen && (
        <Card
          id={`rental-request-${listing.id}`}
          className="p-5 shadow-none sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dusty-rose">
                Local demo request
              </p>
              <h2 className="mt-2 font-serif text-2xl text-primary">
                Request {listing.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-text">
                Owner: {listing.owner.name} · Listing dates require owner
                confirmation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="min-h-11 shrink-0 rounded-pill border border-border px-4 text-sm font-medium text-primary hover:border-primary/40"
            >
              Close
            </button>
          </div>

          <form className="mt-6" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <label
                htmlFor={`pickup-date-${listing.id}`}
                className="text-sm font-semibold text-primary"
              >
                Pickup date
                <input
                  id={`pickup-date-${listing.id}`}
                  type="date"
                  min={getLocalDateString()}
                  value={pickupDate}
                  aria-invalid={showValidation && Boolean(dateError)}
                  aria-describedby={
                    showValidation && dateError
                      ? `rental-date-error-${listing.id}`
                      : undefined
                  }
                  onChange={(event) => setPickupDate(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                />
              </label>
              <label
                htmlFor={`return-date-${listing.id}`}
                className="text-sm font-semibold text-primary"
              >
                Return date
                <input
                  id={`return-date-${listing.id}`}
                  type="date"
                  min={minimumReturnDate}
                  value={returnDate}
                  aria-invalid={showValidation && Boolean(dateError)}
                  aria-describedby={
                    showValidation && dateError
                      ? `rental-date-error-${listing.id}`
                      : undefined
                  }
                  onChange={(event) => setReturnDate(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                />
              </label>
            </div>

            {showValidation && dateError && (
              <p
                id={`rental-date-error-${listing.id}`}
                role="alert"
                className="mt-3 text-sm text-dusty-rose"
              >
                {dateError}
              </p>
            )}

            <Card className="mt-5 bg-background p-4 shadow-none">
              <h3 className="text-sm font-semibold text-primary">
                Estimated cost
              </h3>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-text">Rental duration</dt>
                  <dd className="font-medium text-primary">
                    {rentalDays === null
                      ? 'Choose valid dates'
                      : `${rentalDays} ${rentalDays === 1 ? 'day' : 'days'}`}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-text">Daily price</dt>
                  <dd className="font-medium text-primary">
                    {currencyFormatter.format(listing.dailyPriceInr)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-border pt-2">
                  <dt className="font-semibold text-primary">
                    Estimated rental cost
                  </dt>
                  <dd className="font-semibold text-primary">
                    {estimatedTotal === null
                      ? '—'
                      : currencyFormatter.format(estimatedTotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pt-1">
                  <dt className="text-muted-text">Stated deposit (separate)</dt>
                  <dd className="font-medium text-primary">
                    {currencyFormatter.format(listing.securityDepositInr)}
                  </dd>
                </div>
              </dl>
              <p className="mt-3 text-xs leading-5 text-muted-text">
                Return date is the end date and is not counted as another
                rental day. The deposit is not part of the rental-cost estimate.
              </p>
            </Card>

            <div className="mt-5 rounded-lg border border-border p-4">
              <h3 className="text-sm font-semibold text-primary">
                Listing terms and handover
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-5 text-text/85">
                {listing.rentalTerms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
                <li>
                  At any future handover and return, compare the item condition
                  and included accessories together.
                </li>
              </ul>
            </div>

            <p className="mt-4 rounded-lg bg-powder-blue/25 p-3 text-xs leading-5 text-muted-text">
              Dates are a request only. This demo has no confirmed availability
              calendar, so no selected date is represented as available or
              reserved. The owner would need to approve the request.
            </p>

            <div className="mt-5">
              <label className="flex items-start gap-3 text-sm leading-5 text-text">
                <input
                  type="checkbox"
                  checked={hasAcknowledgedTerms}
                  aria-invalid={acknowledgementError}
                  aria-describedby={
                    acknowledgementError
                      ? `rental-terms-error-${listing.id}`
                      : undefined
                  }
                  onChange={(event) =>
                    setHasAcknowledgedTerms(event.target.checked)
                  }
                  className="mt-0.5 size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
                <span>
                  I have read and acknowledge the displayed listing terms,
                  requested dates, and estimated costs.
                </span>
              </label>
              {acknowledgementError && (
                <p
                  id={`rental-terms-error-${listing.id}`}
                  role="alert"
                  className="mt-2 text-sm text-dusty-rose"
                >
                  Acknowledge the displayed terms before submitting a request.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="submit" size="lg">
                Submit demo request
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </Button>
            </div>
            <p className="mt-3 text-xs leading-5 text-muted-text">
              No request will be sent to an owner. No booking, payment,
              deposit collection, or notification occurs.
            </p>
          </form>
        </Card>
      )}
    </div>
  )
}
