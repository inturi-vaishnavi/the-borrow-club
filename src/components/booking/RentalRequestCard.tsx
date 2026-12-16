import { AlertTriangle } from 'lucide-react'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import {
  canTransitionRentalRequest,
  getLocalDateString,
} from '../../lib/rentalRequests'
import type {
  RentalRequest,
  RentalRequestStatus,
} from '../../types/rentalRequest'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const statusLabels: Record<RentalRequestStatus, string> = {
  'pending-owner-approval': 'Pending owner approval',
  approved: 'Approved (demo)',
  declined: 'Declined (demo)',
  cancelled: 'Cancelled (demo)',
  active: 'Active rental (demo)',
  returned: 'Returned (demo)',
  overdue: 'Overdue (demo)',
  disputed: 'Disputed (demo)',
}

interface RentalRequestCardProps {
  request: RentalRequest
  perspective: 'renter' | 'owner'
  canManageRequest: boolean
  onTransition: (
    requestId: string,
    status: RentalRequestStatus,
  ) => void
}

function formatDate(dateString: string) {
  const date = new Date(`${dateString}T00:00:00Z`)
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(date)
}

export function RentalRequestCard({
  request,
  perspective,
  canManageRequest,
  onTransition,
}: RentalRequestCardProps) {
  const isOwnerExample = request.source === 'owner-demo-example'
  const canManageAsOwner =
    canManageRequest && perspective === 'owner' && isOwnerExample
  const canManageAsRenter =
    canManageRequest &&
    perspective === 'renter' &&
    request.source === 'renter-submitted'
  const canManageStatus = canManageAsOwner || canManageAsRenter
  const isPending = request.status === 'pending-owner-approval'
  const today = getLocalDateString()
  const canStart = canTransitionRentalRequest(request, 'active', today)
  const canFlagOverdue = canTransitionRentalRequest(request, 'overdue', today)
  const canRecordDispute = canTransitionRentalRequest(
    request,
    'disputed',
    today,
  )

  return (
    <Card className="p-5 shadow-none sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl text-primary">
            {request.listingTitle}
          </h3>
          <p className="mt-1 text-xs text-muted-text">
            Demo request · ID {request.id}
          </p>
        </div>
        <Badge
          tone={
            request.status === 'pending-owner-approval' ||
            request.status === 'overdue' ||
            request.status === 'disputed'
              ? 'accent'
              : 'powder'
          }
        >
          {statusLabels[request.status]}
        </Badge>
      </div>

      <dl className="mt-5 grid gap-x-6 gap-y-4 border-t border-border pt-5 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-text">
            {perspective === 'renter' ? 'Listing owner (sample)' : 'Renter'}
          </dt>
          <dd className="mt-1 font-medium text-primary">
            {perspective === 'renter'
              ? request.ownerDisplayName
              : request.renterDisplayName}
          </dd>
        </div>
        <div>
          <dt className="text-muted-text">Requested period</dt>
          <dd className="mt-1 font-medium text-primary">
            {formatDate(request.pickupDate)} – {formatDate(request.returnDate)}
          </dd>
        </div>
        <div>
          <dt className="text-muted-text">Rental duration</dt>
          <dd className="mt-1 font-medium text-primary">
            {request.rentalDays} {request.rentalDays === 1 ? 'day' : 'days'}
          </dd>
        </div>
        <div>
          <dt className="text-muted-text">Estimated rental amount</dt>
          <dd className="mt-1 font-medium text-primary">
            {currencyFormatter.format(request.estimatedTotalInr)}
          </dd>
          <p className="mt-1 text-xs text-muted-text">
            {currencyFormatter.format(request.dailyPriceInr)} per day
          </p>
        </div>
        <div>
          <dt className="text-muted-text">Stated deposit (separate)</dt>
          <dd className="mt-1 font-medium text-primary">
            {currencyFormatter.format(request.securityDepositInr)}
          </dd>
        </div>
      </dl>

      {request.source === 'owner-demo-example' && (
        <p className="mt-4 rounded-lg bg-powder-blue/25 p-3 text-xs leading-5 text-muted-text">
          Illustrative incoming request and renter placeholder only. This is
          not a real renter request; these dates do not confirm availability.
        </p>
      )}
      {request.status === 'overdue' && (
        <p className="mt-4 flex gap-2 rounded-lg bg-accent/25 p-3 text-xs leading-5 text-text">
          <AlertTriangle
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
          />
          Overdue is a demo tracking state only. It is not a finding of theft,
          fault, or intent.
        </p>
      )}
      {request.status === 'disputed' && (
        <p className="mt-4 rounded-lg bg-powder-blue/25 p-3 text-xs leading-5 text-muted-text">
          A dispute is recorded in this demo without deciding who is at fault
          or resolving the issue.
        </p>
      )}
      <p className="mt-4 text-xs leading-5 text-muted-text">
        Local demonstration only. No owner or renter was notified; no payment,
        deposit collection, or real booking occurred.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {canManageAsOwner && isPending && (
          <>
            <Button
              size="sm"
              onClick={() =>
                onTransition(request.id, 'approved')
              }
            >
              Simulate owner approval
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onTransition(request.id, 'declined')}
            >
              Simulate decline
            </Button>
          </>
        )}

        {canManageAsRenter && isPending && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              const confirmed = window.confirm(
                'Cancel this pending demo request? This only changes browser-local demo data; no owner will be notified.',
              )
              if (confirmed) onTransition(request.id, 'cancelled')
            }}
          >
            Cancel pending request (demo)
          </Button>
        )}

        {canManageStatus && request.status === 'approved' && canStart && (
          <Button
            size="sm"
            onClick={() => onTransition(request.id, 'active')}
          >
            Mark active (demo)
          </Button>
        )}

        {canManageStatus && request.status === 'active' && canFlagOverdue && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => onTransition(request.id, 'overdue')}
          >
            Flag overdue (demo)
          </Button>
        )}

        {canManageStatus &&
          (request.status === 'active' || request.status === 'overdue') && (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => onTransition(request.id, 'returned')}
          >
            Mark returned (demo)
          </Button>
        )}

        {canManageStatus && canRecordDispute && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => onTransition(request.id, 'disputed')}
          >
            Record a dispute (demo)
          </Button>
        )}
      </div>

      {canManageStatus && request.status === 'approved' && !canStart && (
        <p className="mt-3 text-xs text-muted-text">
          The demo rental can be marked active once its pickup date begins.
        </p>
      )}
      {canManageStatus && request.status === 'active' && !canFlagOverdue && (
        <p className="mt-3 text-xs text-muted-text">
          It can be flagged overdue only after the requested return date passes.
        </p>
      )}
    </Card>
  )
}
