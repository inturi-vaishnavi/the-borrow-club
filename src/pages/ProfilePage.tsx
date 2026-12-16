import { useState, type FormEvent } from 'react'
import { Pencil, UserRound } from 'lucide-react'
import { RentalRequestCard } from '../components/booking/RentalRequestCard'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { featuredRentals } from '../data/marketplace'
import { DEMO_PROFILE } from '../data/demoProfile'
import { useRentalRequests } from '../hooks/useRentalRequests'
import {
  createOwnerExampleRequest,
  transitionRentalRequest,
} from '../lib/rentalRequests'
import type { RentalRequestStatus } from '../types/rentalRequest'

interface DemoProfile {
  name: string
  email: string
  location: string
}

const initialProfile: DemoProfile = {
  ...DEMO_PROFILE,
}

export function ProfilePage() {
  const [profile, setProfile] = useState(initialProfile)
  const [draft, setDraft] = useState(initialProfile)
  const [isEditing, setIsEditing] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [rentalStatusMessage, setRentalStatusMessage] = useState('')
  const [selectedOwnerListingId, setSelectedOwnerListingId] = useState(
    featuredRentals[0]?.id ?? '',
  )
  const rentalRequests = useRentalRequests()
  const renterRequests = rentalRequests.filter(
    (request) => request.source === 'renter-submitted',
  )
  const ownerExampleRequests = rentalRequests.filter(
    (request) => request.source === 'owner-demo-example',
  )
  const selectedOwnerListing = featuredRentals.find(
    (listing) => listing.id === selectedOwnerListingId,
  )
  const hasPendingOwnerExample = ownerExampleRequests.some(
    (request) =>
      request.listingId === selectedOwnerListingId &&
      request.status === 'pending-owner-approval',
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setProfile(draft)
    setIsEditing(false)
    setStatusMessage(
      'Demo profile updated locally. No account data was saved.',
    )
  }

  const cancelEditing = () => {
    setDraft(profile)
    setIsEditing(false)
    setStatusMessage('')
  }

  const handleRequestTransition = (
    requestId: string,
    nextStatus: RentalRequestStatus,
  ) => {
    const result = transitionRentalRequest(requestId, nextStatus)

    if (!result) {
      setRentalStatusMessage(
        'That status change is not available for this demo request.',
      )
      return
    }

    const statusLabel =
      nextStatus === 'approved'
        ? 'Simulated owner approval recorded.'
        : nextStatus === 'declined'
          ? 'Simulated decline recorded.'
          : nextStatus === 'cancelled'
            ? 'Demo request cancelled.'
            : nextStatus === 'active'
              ? 'Demo rental marked active.'
              : nextStatus === 'returned'
                ? 'Demo rental marked returned.'
                : nextStatus === 'overdue'
                  ? 'Demo request flagged overdue; this is not a finding of theft or fault.'
                  : 'Demo dispute recorded without deciding fault.'

    setRentalStatusMessage(
      result.storedLocally
        ? `${statusLabel} Saved only in this browser; no person was notified.`
        : `${statusLabel} Available only for this page session because browser storage failed.`,
    )
  }

  const handleCreateOwnerExample = () => {
    if (!selectedOwnerListing) return

    const result = createOwnerExampleRequest(selectedOwnerListing)
    setRentalStatusMessage(
      result.storedLocally
        ? 'Illustrative owner-inbox request created locally. It is not a real renter request and is not saved to a server.'
        : 'Illustrative request created for this page session only; browser storage was unavailable.',
    )
  }

  const initials = profile.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
      <div className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-dusty-rose">
          Illustrative demo profile
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-primary sm:text-5xl">
          Profile
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-text">
          This profile uses clearly labelled demo data. It is not an
          authenticated account, and any rental activity shown is simulated
          browser-local data rather than a real booking or server record.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <Card className="p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex size-16 items-center justify-center rounded-full bg-powder-blue text-xl font-semibold text-primary">
              {initials}
            </span>
            <div>
              <h2 className="font-serif text-2xl text-primary">{profile.name}</h2>
              <p className="mt-1 text-sm text-muted-text">{profile.email}</p>
            </div>
          </div>

          <dl className="mt-6 space-y-4 border-t border-border pt-6 text-sm">
            <div>
              <dt className="text-muted-text">Location</dt>
              <dd className="mt-1 font-medium text-primary">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-muted-text">Account model</dt>
              <dd className="mt-1 font-medium text-primary">
                One account can borrow and lend
              </dd>
            </div>
          </dl>

          {!isEditing && (
            <Button
              variant="outline"
              size="sm"
              className="mt-6"
              onClick={() => {
                setDraft(profile)
                setIsEditing(true)
              }}
            >
              <Pencil aria-hidden="true" className="mr-2 size-4" />
              Edit demo profile
            </Button>
          )}
        </Card>

        <div className="space-y-6">
          {isEditing && (
            <Card className="p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-primary">
                Edit demo profile
              </h2>
              <form className="mt-6" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="profile-name" className="text-sm font-semibold text-primary">
                    Name
                  </label>
                  <input
                    id="profile-name"
                    value={draft.name}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    className="mt-2 h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-text outline-none focus:border-primary"
                  />
                </div>
                <div className="mt-5">
                  <label htmlFor="profile-email" className="text-sm font-semibold text-primary">
                    Email
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    value={draft.email}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    className="mt-2 h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-text outline-none focus:border-primary"
                  />
                </div>
                <div className="mt-5">
                  <label
                    htmlFor="profile-location"
                    className="text-sm font-semibold text-primary"
                  >
                    Location
                  </label>
                  <select
                    id="profile-location"
                    value={draft.location}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        location: event.target.value,
                      }))
                    }
                    className="mt-2 h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-text outline-none focus:border-primary"
                  >
                    <option>Gachibowli</option>
                    <option>Kondapur</option>
                    <option>Miyapur</option>
                    <option>Kukatpally</option>
                    <option>Banjara Hills</option>
                  </select>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button type="submit" size="sm">
                    Save demo changes
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={cancelEditing}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}

          <section aria-labelledby="rental-activity-heading">
            <h2
              id="rental-activity-heading"
              className="font-serif text-2xl text-primary"
            >
              Rental activity
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-text">
              This single demo profile can appear in both renter and owner
              views. These local examples are not real bookings or account
              records.
            </p>

            <Card className="mt-5 p-6 sm:p-8">
              <h3 className="font-serif text-xl text-primary">
                Requests I made <span className="font-sans text-sm">(renter)</span>
              </h3>
              {renterRequests.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {renterRequests.map((request) => (
                    <RentalRequestCard
                      key={request.id}
                      request={request}
                      perspective="renter"
                      onTransition={handleRequestTransition}
                    />
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm leading-6 text-muted-text">
                  No demo requests yet. A request submitted from an item page
                  will appear here as pending owner approval.
                </p>
              )}
            </Card>

            <Card className="mt-5 p-6 sm:p-8">
              <h3 className="font-serif text-xl text-primary">
                Requests for my listings{' '}
                <span className="font-sans text-sm">(owner)</span>
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-text">
                The current demo has no account-to-listing ownership mapping.
                Create a clearly labelled sample request to exercise simulated
                owner approval or decline; this does not assert that the
                profile owns the sample listing.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
                <label
                  htmlFor="owner-demo-listing"
                  className="flex-1 text-sm font-semibold text-primary"
                >
                  Sample listing for this owner-side scenario
                  <select
                    id="owner-demo-listing"
                    value={selectedOwnerListingId}
                    onChange={(event) =>
                      setSelectedOwnerListingId(event.target.value)
                    }
                    className="mt-2 min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm font-normal text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                  >
                    {featuredRentals.map((listing) => (
                      <option key={listing.id} value={listing.id}>
                        {listing.title}
                      </option>
                    ))}
                  </select>
                </label>
                <Button
                  type="button"
                  variant="outline"
                  disabled={!selectedOwnerListing || hasPendingOwnerExample}
                  onClick={handleCreateOwnerExample}
                >
                  {hasPendingOwnerExample
                    ? 'Pending example exists'
                    : 'Create sample incoming request'}
                </Button>
              </div>

              {ownerExampleRequests.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {ownerExampleRequests.map((request) => (
                    <RentalRequestCard
                      key={request.id}
                      request={request}
                      perspective="owner"
                      onTransition={handleRequestTransition}
                    />
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm leading-6 text-muted-text">
                  No incoming owner-side examples have been created.
                </p>
              )}
            </Card>
            <p
              aria-live="polite"
              className="mt-4 min-h-6 text-sm text-muted-text"
            >
              {rentalStatusMessage}
            </p>
          </section>

          <Card className="p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-primary">My Listings</h2>
            <p className="mt-3 text-sm leading-6 text-muted-text">
              No listings are connected to this demo profile. The owner-side
              request example uses existing sample listing details only.
            </p>
          </Card>

          <Card className="p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-primary">Account Settings</h2>
            <p className="mt-3 text-sm leading-6 text-muted-text">
              Account settings are not connected. This demo does not change real
              account information.
            </p>
          </Card>

          <p aria-live="polite" className="min-h-6 text-sm text-muted-text">
            {statusMessage}
          </p>
        </div>
      </div>

      <span className="mt-8 inline-flex items-center gap-2 text-sm text-muted-text">
        <UserRound aria-hidden="true" className="size-4" />
        Illustrative frontend profile only
      </span>
    </section>
  )
}
