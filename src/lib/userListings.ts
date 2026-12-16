import { DEMO_PROFILE } from '../data/demoProfile'
import { categories } from '../data/categories'
import { LOCATION_OPTIONS } from '../hooks/useLocationPreference'
import {
  listingConditionOptions,
  type ListingImage,
  type ListingOwner,
  type MarketplaceListing,
} from '../types/marketplace'
import type { LocalDataStatus } from '../types/localData'

const STORAGE_KEY = 'the-borrow-club-user-listings-v1'
export const DEMO_OWNER_ID = 'demo-profile-aarav-sharma'

export type UserListingStatus = 'active' | 'paused'

export interface UserListingRecord {
  ownerId: string
  status: UserListingStatus
  listing: MarketplaceListing
}

export type UserListingInput = Omit<
  MarketplaceListing,
  'id' | 'owner' | 'city' | 'availability'
>

export type UserListingWriteResult =
  | { ok: true; record?: UserListingRecord }
  | { ok: false; reason: 'not-found' | 'invalid-transition' | 'storage-error' }

const listeners = new Set<() => void>()
const emptyRecords: UserListingRecord[] = []

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

function isListingImage(value: unknown): value is ListingImage {
  return (
    isRecord(value) &&
    typeof value.url === 'string' &&
    /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(
      value.url,
    ) &&
    typeof value.alt === 'string' &&
    (value.isPrimary === undefined || typeof value.isPrimary === 'boolean')
  )
}

function isListingOwner(value: unknown): value is ListingOwner {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.locality === 'string' &&
    (value.profileImageUrl === undefined ||
      typeof value.profileImageUrl === 'string') &&
    (value.rating === undefined ||
      (typeof value.rating === 'number' && Number.isFinite(value.rating))) &&
    (value.reviewCount === undefined ||
      (typeof value.reviewCount === 'number' &&
        Number.isInteger(value.reviewCount)))
  )
}

function isMarketplaceListing(value: unknown): value is MarketplaceListing {
  if (!isRecord(value)) return false

  const availability = value.availability
  const owner = value.owner
  const validCategory = categories.some(
    (category) =>
      category.slug === value.categorySlug &&
      (value.subcategorySlug === undefined ||
        category.subcategories.some(
          (subcategory) => subcategory.slug === value.subcategorySlug,
        )),
  )

  return (
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    typeof value.title === 'string' &&
    validCategory &&
    typeof value.description === 'string' &&
    (value.brand === undefined || typeof value.brand === 'string') &&
    (value.model === undefined || typeof value.model === 'string') &&
    typeof value.dailyPriceInr === 'number' &&
    Number.isFinite(value.dailyPriceInr) &&
    value.dailyPriceInr > 0 &&
    typeof value.securityDepositInr === 'number' &&
    Number.isFinite(value.securityDepositInr) &&
    value.securityDepositInr >= 0 &&
    typeof value.minimumRentalDays === 'number' &&
    Number.isInteger(value.minimumRentalDays) &&
    value.minimumRentalDays >= 1 &&
    typeof value.condition === 'string' &&
    listingConditionOptions.some(
      (condition) => condition === value.condition,
    ) &&
    value.city === 'Hyderabad' &&
    typeof value.locality === 'string' &&
    LOCATION_OPTIONS.some(
      (location) => location === value.locality && location !== 'Hyderabad',
    ) &&
    Array.isArray(value.images) &&
    value.images.length <= 5 &&
    value.images.every(isListingImage) &&
    isStringArray(value.includedAccessories) &&
    (value.accessoriesDisclosure === undefined ||
      typeof value.accessoriesDisclosure === 'string') &&
    (value.existingDamage === undefined ||
      typeof value.existingDamage === 'string') &&
    isStringArray(value.rentalTerms) &&
    (value.pickupExpectations === undefined ||
      typeof value.pickupExpectations === 'string') &&
    (value.returnExpectations === undefined ||
      typeof value.returnExpectations === 'string') &&
    (value.usageInstructions === undefined ||
      typeof value.usageInstructions === 'string') &&
    (value.additionalConditions === undefined ||
      typeof value.additionalConditions === 'string') &&
    isRecord(availability) &&
    Array.isArray(availability.unavailableDateRanges) &&
    availability.unavailableDateRanges.every(
      (range) =>
        isRecord(range) &&
        typeof range.startDate === 'string' &&
        typeof range.endDate === 'string',
    ) &&
    isListingOwner(owner)
  )
}

function isUserListingRecord(value: unknown): value is UserListingRecord {
  return (
    isRecord(value) &&
    value.ownerId === DEMO_OWNER_ID &&
    (value.status === 'active' || value.status === 'paused') &&
    isMarketplaceListing(value.listing) &&
    value.listing.owner.id === DEMO_OWNER_ID
  )
}

interface UserListingReadResult {
  records: UserListingRecord[] | null
  status: LocalDataStatus
}

function readRecords(): UserListingReadResult {
  if (typeof window === 'undefined') {
    return { records: null, status: 'unavailable' }
  }

  let stored: string | null
  try {
    stored = window.localStorage.getItem(STORAGE_KEY)
  } catch (error) {
    console.warn('Unable to read saved listing demo data.', error)
    return { records: null, status: 'unavailable' }
  }

  if (stored === null) return { records: emptyRecords, status: 'ready' }

  let parsed: unknown
  try {
    parsed = JSON.parse(stored)
  } catch (error) {
    console.warn('Saved listing demo data is malformed.', error)
    return { records: null, status: 'malformed' }
  }

  if (!Array.isArray(parsed)) {
    console.warn('Saved listing demo data has an unexpected format.')
    return { records: null, status: 'malformed' }
  }

  const validRecords = parsed.filter(isUserListingRecord)
  if (validRecords.length !== parsed.length) {
    console.warn(
      'Some saved listing demo records were malformed and have been ignored.',
    )
    return { records: validRecords, status: 'malformed' }
  }

  return { records: validRecords, status: 'ready' }
}

const initialRead = readRecords()
let currentRecords = initialRead.records ?? emptyRecords
let storageStatus = initialRead.status

function notifyListeners() {
  listeners.forEach((listener) => listener())
}

export function subscribeToUserListings(listener: () => void) {
  listeners.add(listener)
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      const result = readRecords()
      if (result.records !== null) currentRecords = result.records
      storageStatus = result.status
      notifyListeners()
    }
  }

  window.addEventListener('storage', handleStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', handleStorage)
  }
}

export function getUserListingsSnapshot() {
  return currentRecords
}

export function getUserListingsStorageStatus() {
  return storageStatus
}

function saveRecords(records: UserListingRecord[]): boolean {
  if (storageStatus !== 'ready') return false

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
  } catch (error) {
    console.warn('Unable to save listing demo data in this browser.', error)
    storageStatus = 'unavailable'
    notifyListeners()
    return false
  }

  currentRecords = records
  notifyListeners()
  return true
}

function createListingId() {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return `user-${crypto.randomUUID()}`
  }

  return `user-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2)}`
}

function createOwner(locality: string): ListingOwner {
  return {
    id: DEMO_OWNER_ID,
    name: DEMO_PROFILE.name,
    locality,
  }
}

export function createUserListing(
  input: UserListingInput,
): UserListingWriteResult {
  const record: UserListingRecord = {
    ownerId: DEMO_OWNER_ID,
    status: 'active',
    listing: {
      ...input,
      id: createListingId(),
      city: 'Hyderabad',
      availability: { unavailableDateRanges: [] },
      owner: createOwner(input.locality),
    },
  }
  const nextRecords = [...currentRecords, record]

  return saveRecords(nextRecords)
    ? { ok: true, record }
    : { ok: false, reason: 'storage-error' }
}

export function updateUserListing(
  listingId: string,
  input: UserListingInput,
): UserListingWriteResult {
  const existing = currentRecords.find(
    (record) =>
      record.listing.id === listingId && record.ownerId === DEMO_OWNER_ID,
  )
  if (!existing) return { ok: false, reason: 'not-found' }

  const updatedRecord: UserListingRecord = {
    ...existing,
    listing: {
      ...input,
      id: existing.listing.id,
      city: 'Hyderabad',
      availability: existing.listing.availability,
      owner: createOwner(input.locality),
    },
  }
  const nextRecords = currentRecords.map((record) =>
    record.listing.id === listingId ? updatedRecord : record,
  )

  return saveRecords(nextRecords)
    ? { ok: true, record: updatedRecord }
    : { ok: false, reason: 'storage-error' }
}

export function transitionUserListing(
  listingId: string,
  nextStatus: UserListingStatus,
): UserListingWriteResult {
  const existing = currentRecords.find(
    (record) =>
      record.listing.id === listingId && record.ownerId === DEMO_OWNER_ID,
  )
  if (!existing) return { ok: false, reason: 'not-found' }
  if (
    existing.status === nextStatus ||
    (existing.status === 'active' && nextStatus !== 'paused') ||
    (existing.status === 'paused' && nextStatus !== 'active')
  ) {
    return { ok: false, reason: 'invalid-transition' }
  }

  const updatedRecord = { ...existing, status: nextStatus }
  const nextRecords = currentRecords.map((record) =>
    record.listing.id === listingId ? updatedRecord : record,
  )

  return saveRecords(nextRecords)
    ? { ok: true, record: updatedRecord }
    : { ok: false, reason: 'storage-error' }
}

export function removeUserListing(listingId: string): UserListingWriteResult {
  const existing = currentRecords.find(
    (record) =>
      record.listing.id === listingId && record.ownerId === DEMO_OWNER_ID,
  )
  if (!existing) return { ok: false, reason: 'not-found' }

  const nextRecords = currentRecords.filter(
    (record) => record.listing.id !== listingId,
  )
  return saveRecords(nextRecords)
    ? { ok: true }
    : { ok: false, reason: 'storage-error' }
}
