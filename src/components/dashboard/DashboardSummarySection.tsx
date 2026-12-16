import { Card } from '../ui/Card'
import {
  useRentalRequests,
  useRentalRequestsStorageStatus,
} from '../../hooks/useRentalRequests'
import {
  useUserListings,
  useUserListingsStorageStatus,
} from '../../hooks/useUserListings'
import { getLocalDateString } from '../../lib/rentalRequests'
import { DEMO_OWNER_ID } from '../../lib/userListings'
import { LocalDataStatusNotice } from '../LocalDataStatusNotice'

const summaryItems = [
  {
    id: 'active-listings',
    title: 'Active listings',
    description: 'Owned by this demo profile',
    href: '#my-listings-heading',
    linkText: 'Manage listings',
  },
  {
    id: 'pending-requests',
    title: 'Pending renter requests',
    description: 'Requests made by this demo profile',
    href: '#booking-management-heading',
    linkText: 'Manage bookings',
  },
  {
    id: 'upcoming-rentals',
    title: 'Upcoming approved rentals',
    description: 'Approved requests with a future rental period',
    href: '#booking-management-heading',
    linkText: 'View bookings',
  },
  {
    id: 'returned-rentals',
    title: 'Completed rentals',
    description: 'Requests marked returned',
    href: '#booking-management-heading',
    linkText: 'View bookings',
  },
] as const

export function DashboardSummarySection() {
  const listings = useUserListings()
  const requests = useRentalRequests()
  const listingStatus = useUserListingsStorageStatus()
  const requestStatus = useRentalRequestsStorageStatus()
  const today = getLocalDateString()

  const counts = {
    'active-listings': listings.filter(
      (record) =>
        record.ownerId === DEMO_OWNER_ID && record.status === 'active',
    ).length,
    'pending-requests': requests.filter(
      (request) =>
        request.source === 'renter-submitted' &&
        request.status === 'pending-owner-approval',
    ).length,
    'upcoming-rentals': requests.filter(
      (request) =>
        request.source === 'renter-submitted' &&
        request.status === 'approved' &&
        request.pickupDate >= today &&
        request.returnDate >= today,
    ).length,
    'returned-rentals': requests.filter(
      (request) =>
        request.source === 'renter-submitted' &&
        request.status === 'returned',
    ).length,
  }

  return (
    <section aria-labelledby="dashboard-summary-heading">
      <h2
        id="dashboard-summary-heading"
        className="font-serif text-2xl text-primary"
      >
        Dashboard summary
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted-text">
        Counts use this browser’s locally stored demo records. Illustrative
        owner-request examples are excluded.
      </p>

      <div className="mt-4 space-y-3">
        <LocalDataStatusNotice dataName="listing" status={listingStatus} />
        <LocalDataStatusNotice dataName="rental request" status={requestStatus} />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {summaryItems.map((item) => {
          const status =
            item.id === 'active-listings' ? listingStatus : requestStatus
          const value =
            status === 'ready' ? counts[item.id].toLocaleString('en-IN') : '—'

          return (
            <Card key={item.id} className="p-5 shadow-none">
              <p className="text-sm font-semibold text-muted-text">
                {item.title}
              </p>
              <p className="mt-2 font-serif text-3xl text-primary">{value}</p>
              <p className="mt-1 text-xs leading-5 text-muted-text">
                {item.description}
              </p>
              <a
                href={item.href}
                className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {item.linkText}
              </a>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
