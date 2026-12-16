export const RENTAL_REQUEST_STATUSES = [
  'pending-owner-approval',
  'approved',
  'declined',
  'cancelled',
  'active',
  'returned',
  'overdue',
  'disputed',
] as const

export type RentalRequestStatus = (typeof RENTAL_REQUEST_STATUSES)[number]

export type RentalRequestSource = 'renter-submitted' | 'owner-demo-example'

export interface RentalRequest {
  id: string
  source: RentalRequestSource
  listingId: string
  listingTitle: string
  renterDisplayName: string
  ownerDisplayName: string
  pickupDate: string
  returnDate: string
  rentalDays: number
  dailyPriceInr: number
  estimatedTotalInr: number
  securityDepositInr: number
  status: RentalRequestStatus
  createdAt: string
  updatedAt: string
}
