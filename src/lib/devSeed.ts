import { featuredRentals } from '../data/marketplace'
import { getRentalRequestsSnapshot } from './rentalRequests'
import {
  createOwnerExampleRequest,
  getRentalRequestsStorageStatus,
} from './rentalRequests'
import {
  createUserListing,
  getUserListingsSnapshot,
  getUserListingsStorageStatus,
  type UserListingInput,
} from './userListings'

const DEV_SEED_IMAGE_URL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='

export function seedLocalDemoDataFromQuery() {
  if (
    !import.meta.env.DEV ||
    typeof window === 'undefined' ||
    new URLSearchParams(window.location.search).get('seed-demo') !== '1'
  ) {
    return
  }

  if (
    getUserListingsStorageStatus() !== 'ready' ||
    getRentalRequestsStorageStatus() !== 'ready' ||
    getUserListingsSnapshot().length > 0 ||
    getRentalRequestsSnapshot().length > 0
  ) {
    return
  }

  const source = featuredRentals[0]
  const input: UserListingInput = {
    title: source.title,
    categorySlug: source.categorySlug,
    subcategorySlug: source.subcategorySlug,
    description: source.description,
    brand: source.brand,
    model: source.model,
    dailyPriceInr: source.dailyPriceInr,
    securityDepositInr: source.securityDepositInr,
    minimumRentalDays: source.minimumRentalDays,
    condition: source.condition,
    locality: source.locality,
    images: [
      {
        url: DEV_SEED_IMAGE_URL,
        alt: source.images[0]?.alt ?? source.title,
        isPrimary: true,
      },
    ],
    includedAccessories: source.includedAccessories,
    accessoriesDisclosure: source.accessoriesDisclosure,
    existingDamage: source.existingDamage,
    rentalTerms: source.rentalTerms,
    pickupExpectations: source.pickupExpectations,
    returnExpectations: source.returnExpectations,
    usageInstructions: source.usageInstructions,
    additionalConditions: source.additionalConditions,
  }
  const listingResult = createUserListing(input)

  if (listingResult.ok && listingResult.record) {
    createOwnerExampleRequest(listingResult.record.listing)
  }
}
