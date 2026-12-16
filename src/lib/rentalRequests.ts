import type { MarketplaceListing } from '../types/marketplace'
import {
  RENTAL_REQUEST_STATUSES,
  type RentalRequest,
  type RentalRequestSource,
  type RentalRequestStatus,
} from '../types/rentalRequest'
import type { LocalDataStatus } from '../types/localData'

const STORAGE_KEY = 'the-borrow-club-rental-requests-v1'
const requestListeners = new Set<() => void>()

export interface NewRentalRequest {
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
}

export interface StoredRequestResult {
  request: RentalRequest
  storedLocally: boolean
}

export function isValidDateString(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return false

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const parsed = new Date(Date.UTC(year, month - 1, day))

  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  )
}

export function calculateRentalDays(
  pickupDate: string,
  returnDate: string,
): number | null {
  if (!isValidDateString(pickupDate) || !isValidDateString(returnDate)) {
    return null
  }

  const [pickupYear, pickupMonth, pickupDay] = pickupDate
    .split('-')
    .map(Number)
  const [returnYear, returnMonth, returnDay] = returnDate
    .split('-')
    .map(Number)
  const pickup = Date.UTC(pickupYear, pickupMonth - 1, pickupDay)
  const returns = Date.UTC(returnYear, returnMonth - 1, returnDay)
  const duration = (returns - pickup) / 86_400_000

  return Number.isInteger(duration) && duration > 0 ? duration : null
}

export function getLocalDateString(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addDaysToDate(dateString: string, days: number): string {
  if (!isValidDateString(dateString)) return ''

  const [year, month, day] = dateString.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day + days))
  const nextYear = date.getUTCFullYear()
  const nextMonth = String(date.getUTCMonth() + 1).padStart(2, '0')
  const nextDay = String(date.getUTCDate()).padStart(2, '0')
  return `${nextYear}-${nextMonth}-${nextDay}`
}

function isRentalRequestStatus(value: unknown): value is RentalRequestStatus {
  return (
    typeof value === 'string' &&
    RENTAL_REQUEST_STATUSES.some((status) => status === value)
  )
}

function isRentalRequest(value: unknown): value is RentalRequest {
  if (typeof value !== 'object' || value === null) return false

  const candidate = value as Record<string, unknown>
  const validSource =
    candidate.source === 'renter-submitted' ||
    candidate.source === 'owner-demo-example'
  const pickupDate = candidate.pickupDate
  const returnDate = candidate.returnDate
  const validPickupDate =
    typeof pickupDate === 'string' && isValidDateString(pickupDate)
  const validReturnDate =
    typeof returnDate === 'string' && isValidDateString(returnDate)
  const rentalDays =
    validPickupDate && validReturnDate
      ? calculateRentalDays(pickupDate, returnDate)
      : null

  return (
    typeof candidate.id === 'string' &&
    candidate.id.length > 0 &&
    validSource &&
    typeof candidate.listingId === 'string' &&
    typeof candidate.listingTitle === 'string' &&
    typeof candidate.renterDisplayName === 'string' &&
    typeof candidate.ownerDisplayName === 'string' &&
    validPickupDate &&
    validReturnDate &&
    typeof candidate.rentalDays === 'number' &&
    Number.isInteger(candidate.rentalDays) &&
    candidate.rentalDays === rentalDays &&
    typeof candidate.dailyPriceInr === 'number' &&
    Number.isFinite(candidate.dailyPriceInr) &&
    candidate.dailyPriceInr > 0 &&
    typeof candidate.estimatedTotalInr === 'number' &&
    Number.isFinite(candidate.estimatedTotalInr) &&
    candidate.estimatedTotalInr >= 0 &&
    typeof candidate.securityDepositInr === 'number' &&
    Number.isFinite(candidate.securityDepositInr) &&
    candidate.securityDepositInr >= 0 &&
    isRentalRequestStatus(candidate.status) &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  )
}

interface RentalRequestReadResult {
  requests: RentalRequest[] | null
  status: LocalDataStatus
}

function readStoredRequests(): RentalRequestReadResult {
  if (typeof window === 'undefined') {
    return { requests: null, status: 'unavailable' }
  }

  let stored: string | null
  try {
    stored = window.localStorage.getItem(STORAGE_KEY)
  } catch (error) {
    console.warn('Unable to read saved rental demo data.', error)
    return { requests: null, status: 'unavailable' }
  }

  if (stored === null) return { requests: [], status: 'ready' }

  let parsed: unknown
  try {
    parsed = JSON.parse(stored)
  } catch (error) {
    console.warn('Saved rental demo data is malformed.', error)
    return { requests: null, status: 'malformed' }
  }

  if (!Array.isArray(parsed)) {
    console.warn(
      'Saved rental demo data has an unexpected format; ignoring it.',
    )
    return { requests: null, status: 'malformed' }
  }

  const validRequests = parsed.filter(isRentalRequest)
  if (validRequests.length !== parsed.length) {
    console.warn(
      'Some saved rental requests were malformed and have been ignored.',
    )
    return { requests: validRequests, status: 'malformed' }
  }

  return { requests: validRequests, status: 'ready' }
}

const initialRead = readStoredRequests()
let currentRequests = initialRead.requests ?? []
let storageStatus = initialRead.status

function notifyListeners() {
  requestListeners.forEach((listener) => listener())
}

function subscribeToRequests(listener: () => void) {
  requestListeners.add(listener)
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      const result = readStoredRequests()
      if (result.requests !== null) currentRequests = result.requests
      storageStatus = result.status
      notifyListeners()
    }
  }

  window.addEventListener('storage', handleStorage)
  return () => {
    requestListeners.delete(listener)
    window.removeEventListener('storage', handleStorage)
  }
}

export function getRentalRequestsSnapshot() {
  return currentRequests
}

export function getRentalRequestsStorageStatus() {
  return storageStatus
}

function saveRequests(requests: RentalRequest[]): boolean {
  currentRequests = requests
  let storedLocally = false

  if (storageStatus === 'ready') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(requests))
      storedLocally = true
    } catch (error) {
      console.warn('Unable to save rental demo data in this browser.', error)
      storageStatus = 'unavailable'
    }
  }

  notifyListeners()
  return storedLocally
}

function generateRequestId() {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID()
  }

  return `demo-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2)}`
}

export function createRentalRequest(
  input: NewRentalRequest,
): StoredRequestResult {
  const now = new Date().toISOString()
  const request: RentalRequest = {
    ...input,
    id: generateRequestId(),
    status: 'pending-owner-approval',
    createdAt: now,
    updatedAt: now,
  }
  const storedLocally = saveRequests([...currentRequests, request])

  return { request, storedLocally }
}

const allowedTransitions: Record<
  RentalRequestStatus,
  readonly RentalRequestStatus[]
> = {
  'pending-owner-approval': ['approved', 'declined', 'cancelled'],
  approved: ['active', 'disputed'],
  declined: [],
  cancelled: [],
  active: ['returned', 'overdue', 'disputed'],
  returned: ['disputed'],
  overdue: ['returned', 'disputed'],
  disputed: [],
}

export function canTransitionRentalRequest(
  request: RentalRequest,
  nextStatus: RentalRequestStatus,
  today = getLocalDateString(),
): boolean {
  if (!allowedTransitions[request.status].includes(nextStatus)) return false

  if (nextStatus === 'active') {
    return isValidDateString(today) && request.pickupDate <= today
  }

  if (nextStatus === 'overdue') {
    return isValidDateString(today) && today > request.returnDate
  }

  return true
}

export function transitionRentalRequest(
  requestId: string,
  nextStatus: RentalRequestStatus,
): StoredRequestResult | null {
  const existing = currentRequests.find((request) => request.id === requestId)
  if (!existing || !canTransitionRentalRequest(existing, nextStatus)) {
    return null
  }

  const updatedAt = new Date().toISOString()
  const nextRequests = currentRequests.map((request) =>
    request.id === requestId
      ? { ...request, status: nextStatus, updatedAt }
      : request,
  )
  const updatedRequest = nextRequests.find(
    (request) => request.id === requestId,
  )

  if (!updatedRequest) return null

  const storedLocally = saveRequests(nextRequests)
  return { request: updatedRequest, storedLocally }
}

export function createOwnerExampleRequest(
  listing: MarketplaceListing,
): StoredRequestResult {
  const pickupDate = addDaysToDate(getLocalDateString(), 7)
  const rentalDays = Math.max(1, listing.minimumRentalDays)
  const returnDate = addDaysToDate(pickupDate, rentalDays)

  return createRentalRequest({
    source: 'owner-demo-example',
    listingId: listing.id,
    listingTitle: listing.title,
    renterDisplayName: 'Illustrative Demo Renter',
    ownerDisplayName: listing.owner.name,
    pickupDate,
    returnDate,
    rentalDays,
    dailyPriceInr: listing.dailyPriceInr,
    estimatedTotalInr: listing.dailyPriceInr * rentalDays,
    securityDepositInr: listing.securityDepositInr,
  })
}

export { subscribeToRequests }
