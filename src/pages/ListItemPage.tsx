import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowLeft, ImagePlus, Trash2 } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { categories } from '../data/categories'
import { DEMO_PROFILE } from '../data/demoProfile'
import { LOCATION_OPTIONS, type LocationOption } from '../hooks/useLocationPreference'
import { useUserListings } from '../hooks/useUserListings'
import {
  createUserListing,
  DEMO_OWNER_ID,
  updateUserListing,
  type UserListingInput,
  type UserListingRecord,
} from '../lib/userListings'
import {
  listingConditionOptions,
  type ListingCondition,
  type ListingImage,
  type MarketplaceListing,
} from '../types/marketplace'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
})

const MAX_IMAGE_COUNT = 5
const MAX_IMAGE_FILE_BYTES = 1_000_000
const MAX_IMAGE_TOTAL_BYTES = 2_000_000
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const LISTING_LOCALITIES = LOCATION_OPTIONS.filter(
  (location): location is Exclude<LocationOption, 'Hyderabad'> =>
    location !== 'Hyderabad',
)

type ListingLocality = Exclude<LocationOption, 'Hyderabad'>

interface ListingDraft {
  title: string
  categorySlug: string
  subcategorySlug: string
  description: string
  condition: ListingCondition
  brand: string
  model: string
  accessoriesDisclosure: string
  existingDamage: string
  dailyPriceInr: string
  securityDepositInr: string
  minimumRentalDays: string
  locality: ListingLocality
  pickupExpectations: string
  returnExpectations: string
  usageInstructions: string
  additionalConditions: string
  images: ListingImage[]
  hasListingRights: boolean
  hasAccurateDisclosures: boolean
}

type DraftField = keyof Omit<ListingDraft, 'images'>

type DraftErrors = Partial<Record<DraftField, string>>

function getLocality(value: string | undefined): ListingLocality {
  return (
    LISTING_LOCALITIES.find((locality) => locality === value) ??
    LISTING_LOCALITIES[0]
  )
}

function getListingCondition(value: string): ListingCondition | undefined {
  return listingConditionOptions.find((condition) => condition === value)
}

function getListingLocality(value: string): ListingLocality | undefined {
  return LISTING_LOCALITIES.find((locality) => locality === value)
}

function createDraft(record?: UserListingRecord): ListingDraft {
  const listing = record?.listing

  return {
    title: listing?.title ?? '',
    categorySlug: listing?.categorySlug ?? categories[0].slug,
    subcategorySlug: listing?.subcategorySlug ?? '',
    description: listing?.description ?? '',
    condition: listing?.condition ?? 'Good',
    brand: listing?.brand ?? '',
    model: listing?.model ?? '',
    accessoriesDisclosure:
      listing?.accessoriesDisclosure ??
      listing?.includedAccessories.join('\n') ??
      '',
    existingDamage: listing?.existingDamage ?? '',
    dailyPriceInr:
      listing === undefined ? '' : String(listing.dailyPriceInr),
    securityDepositInr:
      listing === undefined ? '0' : String(listing.securityDepositInr),
    minimumRentalDays:
      listing === undefined ? '1' : String(listing.minimumRentalDays),
    locality: getLocality(listing?.locality),
    pickupExpectations: listing?.pickupExpectations ?? '',
    returnExpectations: listing?.returnExpectations ?? '',
    usageInstructions: listing?.usageInstructions ?? '',
    additionalConditions: listing?.additionalConditions ?? '',
    images: listing?.images ?? [],
    hasListingRights: false,
    hasAccurateDisclosures: false,
  }
}

function validateDraft(draft: ListingDraft): DraftErrors {
  const errors: DraftErrors = {}
  const category = categories.find((item) => item.slug === draft.categorySlug)
  const dailyPrice = Number(draft.dailyPriceInr)
  const deposit = Number(draft.securityDepositInr)
  const minimumDays = Number(draft.minimumRentalDays)

  if (draft.title.trim().length < 3 || draft.title.trim().length > 80) {
    errors.title = 'Enter a title between 3 and 80 characters.'
  }
  if (!category) errors.categorySlug = 'Choose a category.'
  if (
    draft.subcategorySlug &&
    !category?.subcategories.some(
      (subcategory) => subcategory.slug === draft.subcategorySlug,
    )
  ) {
    errors.subcategorySlug = 'Choose a subcategory from this category.'
  }
  if (draft.description.trim().length < 20) {
    errors.description = 'Add a description of at least 20 characters.'
  }
  if (!listingConditionOptions.some((condition) => condition === draft.condition)) {
    errors.condition = 'Choose an item condition.'
  }
  if (!draft.accessoriesDisclosure.trim()) {
    errors.accessoriesDisclosure =
      "Describe included accessories, or enter 'None' if there are none."
  }
  if (!draft.existingDamage.trim()) {
    errors.existingDamage =
      "Disclose existing damage, or enter 'None' if there is none."
  }
  if (!Number.isFinite(dailyPrice) || dailyPrice <= 0) {
    errors.dailyPriceInr = 'Enter a daily rental price greater than ₹0.'
  }
  if (!Number.isFinite(deposit) || deposit < 0) {
    errors.securityDepositInr = 'Enter a deposit of ₹0 or more.'
  }
  if (!Number.isInteger(minimumDays) || minimumDays < 1) {
    errors.minimumRentalDays = 'Enter a minimum duration of at least 1 day.'
  }
  if (!LISTING_LOCALITIES.includes(draft.locality)) {
    errors.locality = 'Choose a Hyderabad locality.'
  }
  if (!draft.pickupExpectations.trim()) {
    errors.pickupExpectations = 'Describe how pickup should be arranged.'
  }
  if (!draft.returnExpectations.trim()) {
    errors.returnExpectations = 'Describe how return should be arranged.'
  }
  if (!draft.hasListingRights) {
    errors.hasListingRights =
      'Confirm that you own the item or have authority to list it.'
  }
  if (!draft.hasAccurateDisclosures) {
    errors.hasAccurateDisclosures =
      'Confirm that listing details, damage, and accessories are accurate.'
  }

  return errors
}

function parseAccessories(disclosure: string): string[] {
  return disclosure
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter((item) => item && item.toLocaleLowerCase() !== 'none')
}

function toListingInput(draft: ListingDraft): UserListingInput {
  const optionalTerms = [
    draft.usageInstructions.trim(),
    draft.additionalConditions.trim(),
  ].filter(Boolean)

  return {
    title: draft.title.trim(),
    categorySlug: draft.categorySlug,
    ...(draft.subcategorySlug
      ? { subcategorySlug: draft.subcategorySlug }
      : {}),
    description: draft.description.trim(),
    ...(draft.brand.trim() ? { brand: draft.brand.trim() } : {}),
    ...(draft.model.trim() ? { model: draft.model.trim() } : {}),
    dailyPriceInr: Number(draft.dailyPriceInr),
    securityDepositInr: Number(draft.securityDepositInr),
    minimumRentalDays: Number(draft.minimumRentalDays),
    condition: draft.condition,
    locality: draft.locality,
    images: draft.images.map((image, index) => ({
      ...image,
      alt: `${draft.title.trim()} photo ${index + 1}`,
      isPrimary: index === 0,
    })),
    includedAccessories: parseAccessories(draft.accessoriesDisclosure),
    accessoriesDisclosure: draft.accessoriesDisclosure.trim(),
    existingDamage: draft.existingDamage.trim(),
    rentalTerms: [
      draft.pickupExpectations.trim(),
      draft.returnExpectations.trim(),
      ...optionalTerms,
    ],
    pickupExpectations: draft.pickupExpectations.trim(),
    returnExpectations: draft.returnExpectations.trim(),
    ...(draft.usageInstructions.trim()
      ? { usageInstructions: draft.usageInstructions.trim() }
      : {}),
    ...(draft.additionalConditions.trim()
      ? { additionalConditions: draft.additionalConditions.trim() }
      : {}),
  }
}

function getDataUrlSize(dataUrl: string) {
  const commaIndex = dataUrl.indexOf(',')
  if (commaIndex < 0) return 0
  return Math.floor(((dataUrl.length - commaIndex - 1) * 3) / 4)
}

function readImageAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result)
      else reject(new Error('The selected image could not be read.'))
    }
    reader.onerror = () =>
      reject(reader.error ?? new Error('The selected image could not be read.'))
    reader.readAsDataURL(file)
  })
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null
  return (
    <p id={id} className="mt-1 text-sm text-dusty-rose">
      {children}
    </p>
  )
}

function ListingEditor({ record }: { record?: UserListingRecord }) {
  const [draft, setDraft] = useState(() => createDraft(record))
  const [errors, setErrors] = useState<DraftErrors>({})
  const [formError, setFormError] = useState('')
  const [imageError, setImageError] = useState('')
  const [isReadingImages, setIsReadingImages] = useState(false)
  const [isPreviewing, setIsPreviewing] = useState(false)
  const [savedListingId, setSavedListingId] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  const setField = <K extends DraftField>(
    key: K,
    value: ListingDraft[K],
  ) => {
    setDraft((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!(key in current)) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const handleImageSelection = async (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ''
    setImageError('')

    if (files.length === 0) return
    if (draft.images.length + files.length > MAX_IMAGE_COUNT) {
      setImageError(`Choose no more than ${MAX_IMAGE_COUNT} images.`)
      return
    }

    const existingSize = draft.images.reduce(
      (total, image) => total + getDataUrlSize(image.url),
      0,
    )
    const selectedSize = files.reduce((total, file) => total + file.size, 0)
    const unsupportedFile = files.find(
      (file) =>
        !ALLOWED_IMAGE_TYPES.has(file.type) ||
        file.size > MAX_IMAGE_FILE_BYTES,
    )

    if (unsupportedFile) {
      setImageError(
        'Use JPEG, PNG, or WebP images no larger than 1 MB each.',
      )
      return
    }
    if (existingSize + selectedSize > MAX_IMAGE_TOTAL_BYTES) {
      setImageError('Keep the combined image size at or below 2 MB.')
      return
    }

    setIsReadingImages(true)
    try {
      const dataUrls = await Promise.all(files.map(readImageAsDataUrl))
      setDraft((current) => ({
        ...current,
        images: [
          ...current.images,
          ...dataUrls.map((url) => ({ url, alt: draft.title || 'Listing photo' })),
        ],
      }))
    } catch (error) {
      console.warn('Unable to preview a selected listing image.', error)
      setImageError(
        'A selected image could not be read. Try choosing it again.',
      )
    } finally {
      setIsReadingImages(false)
    }
  }

  const handleContinueToPreview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')
    const nextErrors = validateDraft(draft)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus()
      })
      return
    }

    setIsPreviewing(true)
  }

  const handlePublish = () => {
    if (isReadingImages) return

    const listingInput = toListingInput(draft)
    const result = record
      ? updateUserListing(record.listing.id, listingInput)
      : createUserListing(listingInput)

    if (!result.ok) {
      setFormError(
        result.reason === 'storage-error'
          ? 'This listing could not be saved in this browser. No changes were published. Try reducing the image size or available browser storage.'
          : 'This demo listing could not be found or changed. Return to My Listings and try again.',
      )
      return
    }

    if (!result.record) {
      setFormError('The listing was saved, but its details could not be read.')
      return
    }

    setSavedListingId(result.record.listing.id)
  }

  const previewListing: MarketplaceListing = {
    ...toListingInput(draft),
    id: record?.listing.id ?? 'listing-preview',
    city: 'Hyderabad',
    availability: { unavailableDateRanges: [] },
    owner: {
      id: DEMO_OWNER_ID,
      name: DEMO_PROFILE.name,
      locality: draft.locality,
    },
  }

  if (savedListingId) {
    return (
      <Card className="mt-8 p-6 sm:p-8">
        <Badge tone="sage">
          {record ? 'Updated local demo listing' : 'Locally saved demo listing'}
        </Badge>
        <h2 className="mt-4 font-serif text-3xl text-primary">
          {record ? 'Your changes are saved.' : 'Your listing is saved.'}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-text">
          This listing is stored only in this browser. It has not been
          independently ownership-verified, reviewed, or approved by the
          platform, and is not published to a real marketplace.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={`/item/${savedListingId}`}
            className="inline-flex min-h-11 items-center rounded-pill bg-primary px-5 text-sm font-semibold text-background hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            View listing details
          </Link>
          <Link
            to="/profile"
            className="inline-flex min-h-11 items-center rounded-pill border border-border px-5 text-sm font-semibold text-primary hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Go to My Listings
          </Link>
        </div>
      </Card>
    )
  }

  if (isPreviewing) {
    const category = categories.find(
      (item) => item.slug === previewListing.categorySlug,
    )

    return (
      <div className="mt-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dusty-rose">
              Listing preview
            </p>
            <h2 className="mt-2 font-serif text-3xl text-primary">
              Review before publishing
            </h2>
          </div>
          <Badge tone="warm">Local demo only</Badge>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-text">
          Check the item details, price, deposit, disclosures, and terms. This
          preview does not represent a moderation or ownership review.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
          <ProductCard {...previewListing} />
          <Card className="p-5 sm:p-7">
            <div className="flex flex-wrap gap-2">
              {category && <Badge>{category.name}</Badge>}
              <Badge tone="warm">{previewListing.condition}</Badge>
            </div>
            <h3 className="mt-4 font-serif text-2xl text-primary">
              Listing details
            </h3>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-text/85">
              {previewListing.description}
            </p>
            {(previewListing.brand || previewListing.model) && (
              <p className="mt-4 text-sm text-muted-text">
                {[previewListing.brand, previewListing.model]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            )}
            <dl className="mt-5 grid gap-3 border-y border-border py-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-text">Daily rental price</dt>
                <dd className="mt-1 font-semibold text-primary">
                  {currencyFormatter.format(previewListing.dailyPriceInr)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-text">Deposit (separate)</dt>
                <dd className="mt-1 font-semibold text-primary">
                  {currencyFormatter.format(previewListing.securityDepositInr)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-text">Minimum duration</dt>
                <dd className="mt-1 font-semibold text-primary">
                  {previewListing.minimumRentalDays}{' '}
                  {previewListing.minimumRentalDays === 1 ? 'day' : 'days'}
                </dd>
              </div>
              <div>
                <dt className="text-muted-text">Location</dt>
                <dd className="mt-1 font-semibold text-primary">
                  {previewListing.locality}, Hyderabad
                </dd>
              </div>
              <div>
                <dt className="text-muted-text">Included accessories</dt>
                <dd className="mt-1 font-medium text-text">
                  {previewListing.accessoriesDisclosure}
                </dd>
              </div>
              <div>
                <dt className="text-muted-text">Existing damage</dt>
                <dd className="mt-1 font-medium text-text">
                  {previewListing.existingDamage}
                </dd>
              </div>
            </dl>
            <div className="mt-5">
              <h4 className="text-sm font-semibold text-primary">
                Pickup, return and other terms
              </h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/85">
                {previewListing.rentalTerms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            </div>
            {previewListing.images.length > 1 && (
              <div className="mt-5 flex gap-3 overflow-x-auto">
                {previewListing.images.slice(1).map((image, index) => (
                  <img
                    key={`${image.url}-${index}`}
                    src={image.url}
                    alt={image.alt}
                    className="size-20 shrink-0 rounded-lg border border-border object-cover"
                  />
                ))}
              </div>
            )}
            <p className="mt-5 rounded-lg bg-warm-linen/60 p-3 text-xs leading-5 text-muted-text">
              The deposit is separate from rental charges. No insurance,
              guaranteed compensation, or independent verification is implied.
            </p>
          </Card>
        </div>

        {formError && (
          <p role="alert" className="mt-5 text-sm text-dusty-rose">
            {formError}
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => setIsPreviewing(false)}>
            <ArrowLeft aria-hidden="true" className="mr-2 size-4" />
            Return to edit
          </Button>
          <Button onClick={handlePublish} disabled={isReadingImages}>
            {record ? 'Save listing changes' : 'Publish local demo listing'}
          </Button>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted-text">
          Publishing saves to this browser only. The listing is not reviewed,
          identity-verified, independently ownership-verified, or approved by
          the platform.
        </p>
      </div>
    )
  }

  const category = categories.find((item) => item.slug === draft.categorySlug)

  return (
    <form
      ref={formRef}
      className="mt-8 space-y-6"
      onSubmit={handleContinueToPreview}
      noValidate
    >
      <Card className="p-5 sm:p-7">
        <h2 className="font-serif text-2xl text-primary">Basic information</h2>
        <div className="mt-5 grid gap-5">
          <div>
            <label
              htmlFor="listing-title"
              className="text-sm font-semibold text-primary"
            >
              Item title
            </label>
            <input
              id="listing-title"
              value={draft.title}
              maxLength={80}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'listing-title-error' : undefined}
              onChange={(event) => setField('title', event.target.value)}
              placeholder="e.g. Mirrorless camera with standard lens"
              className="mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            />
            <FieldError id="listing-title-error">{errors.title}</FieldError>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="listing-category"
                className="text-sm font-semibold text-primary"
              >
                Main category
              </label>
              <select
                id="listing-category"
                value={draft.categorySlug}
                aria-invalid={Boolean(errors.categorySlug)}
                aria-describedby={
                  errors.categorySlug ? 'listing-category-error' : undefined
                }
                onChange={(event) => {
                  setField('categorySlug', event.target.value)
                  setField('subcategorySlug', '')
                }}
                className="mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
              >
                {categories.map((option) => (
                  <option key={option.slug} value={option.slug}>
                    {option.name}
                  </option>
                ))}
              </select>
              <FieldError id="listing-category-error">
                {errors.categorySlug}
              </FieldError>
            </div>
            <div>
              <label
                htmlFor="listing-subcategory"
                className="text-sm font-semibold text-primary"
              >
                Subcategory <span className="font-normal text-muted-text">(optional)</span>
              </label>
              <select
                id="listing-subcategory"
                value={draft.subcategorySlug}
                aria-invalid={Boolean(errors.subcategorySlug)}
                aria-describedby={
                  errors.subcategorySlug
                    ? 'listing-subcategory-error'
                    : undefined
                }
                onChange={(event) =>
                  setField('subcategorySlug', event.target.value)
                }
                className="mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
              >
                <option value="">Select a subcategory</option>
                {category?.subcategories.map((subcategory) => (
                  <option key={subcategory.slug} value={subcategory.slug}>
                    {subcategory.name}
                  </option>
                ))}
              </select>
              <FieldError id="listing-subcategory-error">
                {errors.subcategorySlug}
              </FieldError>
            </div>
          </div>
          <div>
            <label
              htmlFor="listing-description"
              className="text-sm font-semibold text-primary"
            >
              Description
            </label>
            <textarea
              id="listing-description"
              rows={4}
              maxLength={2000}
              value={draft.description}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? 'listing-description-error' : undefined
              }
              onChange={(event) => setField('description', event.target.value)}
              placeholder="Describe what the item is suitable for and what renters should know."
              className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            />
            <FieldError id="listing-description-error">
              {errors.description}
            </FieldError>
          </div>
        </div>
      </Card>

      <Card className="p-5 sm:p-7">
        <h2 className="font-serif text-2xl text-primary">Item details</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="listing-condition"
              className="text-sm font-semibold text-primary"
            >
              Condition
            </label>
            <select
              id="listing-condition"
              value={draft.condition}
              onChange={(event) => {
                const condition = getListingCondition(event.target.value)
                if (condition) setField('condition', condition)
              }}
              className="mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            >
              {listingConditionOptions.map((condition) => (
                <option key={condition} value={condition}>
                  {condition}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="listing-brand"
              className="text-sm font-semibold text-primary"
            >
              Brand <span className="font-normal text-muted-text">(optional)</span>
            </label>
            <input
              id="listing-brand"
              value={draft.brand}
              onChange={(event) => setField('brand', event.target.value)}
              placeholder="e.g. Canon"
              className="mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            />
          </div>
          <div>
            <label
              htmlFor="listing-model"
              className="text-sm font-semibold text-primary"
            >
              Model <span className="font-normal text-muted-text">(optional)</span>
            </label>
            <input
              id="listing-model"
              value={draft.model}
              onChange={(event) => setField('model', event.target.value)}
              placeholder="e.g. EOS 250D"
              className="mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            />
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="listing-accessories"
              className="text-sm font-semibold text-primary"
            >
              Included accessories
            </label>
            <textarea
              id="listing-accessories"
              rows={2}
              value={draft.accessoriesDisclosure}
              aria-invalid={Boolean(errors.accessoriesDisclosure)}
              aria-describedby={
                errors.accessoriesDisclosure
                  ? 'listing-accessories-error'
                  : 'listing-accessories-help'
              }
              onChange={(event) =>
                setField('accessoriesDisclosure', event.target.value)
              }
              placeholder="List each item, or enter None"
              className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            />
            <p id="listing-accessories-help" className="mt-1 text-xs text-muted-text">
              Separate items with commas or new lines. Enter “None” if there are no accessories.
            </p>
            <FieldError id="listing-accessories-error">
              {errors.accessoriesDisclosure}
            </FieldError>
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="listing-damage"
              className="text-sm font-semibold text-primary"
            >
              Existing damage or important disclosures
            </label>
            <textarea
              id="listing-damage"
              rows={3}
              value={draft.existingDamage}
              aria-invalid={Boolean(errors.existingDamage)}
              aria-describedby={
                errors.existingDamage ? 'listing-damage-error' : undefined
              }
              onChange={(event) =>
                setField('existingDamage', event.target.value)
              }
              placeholder="Describe scratches, defects, or functional limitations—or enter None"
              className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            />
            <FieldError id="listing-damage-error">
              {errors.existingDamage}
            </FieldError>
          </div>
        </div>
      </Card>

      <Card className="p-5 sm:p-7">
        <h2 className="font-serif text-2xl text-primary">Rental pricing</h2>
        <p className="mt-2 text-sm leading-6 text-muted-text">
          Set the daily rental charge. Any stated deposit is separate from
          rental charges and does not guarantee replacement or compensation.
        </p>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {(
            [
              ['dailyPriceInr', 'Daily rental price (₹)', '850', '0.01'],
              ['securityDepositInr', 'Stated deposit amount (₹)', '0', '0.01'],
              ['minimumRentalDays', 'Minimum duration (days)', '1', '1'],
            ] as const
          ).map(([key, label, placeholder, step]) => (
            <div key={key}>
              <label
                htmlFor={`listing-${key}`}
                className="text-sm font-semibold text-primary"
              >
                {label}
              </label>
              <input
                id={`listing-${key}`}
                type="number"
                min={key === 'dailyPriceInr' ? '0.01' : key === 'minimumRentalDays' ? '1' : '0'}
                step={step}
                value={draft[key]}
                aria-invalid={Boolean(errors[key])}
                aria-describedby={
                  errors[key] ? `listing-${key}-error` : undefined
                }
                onChange={(event) => setField(key, event.target.value)}
                placeholder={placeholder}
                className="mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
              />
              <FieldError id={`listing-${key}-error`}>
                {errors[key]}
              </FieldError>
              {key === 'securityDepositInr' && (
                <p className="mt-1 text-xs leading-5 text-muted-text">
                  Separate from rent; terms are owner-provided. No automatic
                  forfeiture or guaranteed compensation is implied.
                </p>
              )}
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5 sm:p-7">
        <h2 className="font-serif text-2xl text-primary">Location</h2>
        <p className="mt-2 text-sm leading-6 text-muted-text">
          Choose the Hyderabad locality where handover is expected. No map or
          precise address is collected here.
        </p>
        <div className="mt-5 max-w-md">
          <label
            htmlFor="listing-locality"
            className="text-sm font-semibold text-primary"
          >
            Hyderabad locality
          </label>
          <select
            id="listing-locality"
            value={draft.locality}
            aria-invalid={Boolean(errors.locality)}
            aria-describedby={errors.locality ? 'listing-locality-error' : undefined}
            onChange={(event) => {
              const locality = getListingLocality(event.target.value)
              if (locality) setField('locality', locality)
            }}
            className="mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          >
            {LISTING_LOCALITIES.map((locality) => (
              <option key={locality} value={locality}>
                {locality}
              </option>
            ))}
          </select>
          <FieldError id="listing-locality-error">{errors.locality}</FieldError>
        </div>
      </Card>

      <Card className="p-5 sm:p-7">
        <h2 className="font-serif text-2xl text-primary">Photos</h2>
        <p className="mt-2 text-sm leading-6 text-muted-text">
          Select up to {MAX_IMAGE_COUNT} JPEG, PNG, or WebP images (1 MB each,
          2 MB combined). Images are stored as data in this browser only; they
          are not uploaded to a server. Browser storage limits may prevent
          saving.
        </p>
        <label
          htmlFor="listing-photos"
          className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-pill border border-primary/30 px-4 text-sm font-semibold text-primary hover:bg-primary/5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary"
        >
          <ImagePlus aria-hidden="true" className="size-4" />
          {isReadingImages ? 'Reading photos…' : 'Choose photos'}
          <input
            id="listing-photos"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            disabled={isReadingImages || draft.images.length >= MAX_IMAGE_COUNT}
            onChange={handleImageSelection}
            className="sr-only"
          />
        </label>
        {imageError && (
          <p role="alert" className="mt-3 text-sm text-dusty-rose">
            {imageError}
          </p>
        )}
        {draft.images.length > 0 ? (
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {draft.images.map((image, index) => (
              <li
                key={`${image.url.slice(0, 40)}-${index}`}
                className="relative overflow-hidden rounded-lg border border-border"
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="aspect-square w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft((current) => ({
                      ...current,
                      images: current.images.filter(
                        (_, imageIndex) => imageIndex !== index,
                      ),
                    }))
                  }
                  aria-label={`Remove photo ${index + 1}`}
                  className="absolute right-2 top-2 inline-flex size-9 items-center justify-center rounded-full bg-background text-primary shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-muted-text">
            No photos selected. A standard image fallback will be shown.
          </p>
        )}
      </Card>

      <Card className="p-5 sm:p-7">
        <h2 className="font-serif text-2xl text-primary">Rental terms</h2>
        <div className="mt-5 grid gap-5">
          <div>
            <label
              htmlFor="listing-pickup"
              className="text-sm font-semibold text-primary"
            >
              Pickup expectations
            </label>
            <textarea
              id="listing-pickup"
              rows={2}
              value={draft.pickupExpectations}
              aria-invalid={Boolean(errors.pickupExpectations)}
              aria-describedby={
                errors.pickupExpectations ? 'listing-pickup-error' : undefined
              }
              onChange={(event) =>
                setField('pickupExpectations', event.target.value)
              }
              placeholder="e.g. Agree a pickup time and handover location with the owner"
              className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            />
            <FieldError id="listing-pickup-error">
              {errors.pickupExpectations}
            </FieldError>
          </div>
          <div>
            <label
              htmlFor="listing-return"
              className="text-sm font-semibold text-primary"
            >
              Return expectations
            </label>
            <textarea
              id="listing-return"
              rows={2}
              value={draft.returnExpectations}
              aria-invalid={Boolean(errors.returnExpectations)}
              aria-describedby={
                errors.returnExpectations ? 'listing-return-error' : undefined
              }
              onChange={(event) =>
                setField('returnExpectations', event.target.value)
              }
              placeholder="e.g. Return the item with all listed accessories"
              className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            />
            <FieldError id="listing-return-error">
              {errors.returnExpectations}
            </FieldError>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="listing-usage"
                className="text-sm font-semibold text-primary"
              >
                Special usage instructions{' '}
                <span className="font-normal text-muted-text">(optional)</span>
              </label>
              <textarea
                id="listing-usage"
                rows={3}
                value={draft.usageInstructions}
                onChange={(event) =>
                  setField('usageInstructions', event.target.value)
                }
                placeholder="Safe handling or operating notes"
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
              />
            </div>
            <div>
              <label
                htmlFor="listing-conditions"
                className="text-sm font-semibold text-primary"
              >
                Additional conditions or restrictions{' '}
                <span className="font-normal text-muted-text">(optional)</span>
              </label>
              <textarea
                id="listing-conditions"
                rows={3}
                value={draft.additionalConditions}
                onChange={(event) =>
                  setField('additionalConditions', event.target.value)
                }
                placeholder="Any item-specific restrictions"
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
              />
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-5 sm:p-7">
        <h2 className="font-serif text-2xl text-primary">Owner declarations</h2>
        <p className="mt-2 text-sm leading-6 text-muted-text">
          These declarations are owner-provided and are not independently
          verified by the platform.
        </p>
        <div className="mt-5 space-y-4">
          {(
            [
              [
                'hasListingRights',
                'I own this item or have the authority to list it for rent.',
              ],
              [
                'hasAccurateDisclosures',
                'The listing details are accurate, and I have disclosed included accessories and existing damage (or stated “None” where applicable).',
              ],
            ] as const
          ).map(([key, label]) => (
            <div key={key}>
              <label className="flex items-start gap-3 text-sm leading-6 text-text">
                <input
                  type="checkbox"
                  checked={draft[key]}
                  aria-invalid={Boolean(errors[key])}
                  aria-describedby={
                    errors[key] ? `listing-${key}-error` : undefined
                  }
                  onChange={(event) => setField(key, event.target.checked)}
                  className="mt-1 size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
                <span>{label}</span>
              </label>
              <FieldError id={`listing-${key}-error`}>{errors[key]}</FieldError>
            </div>
          ))}
        </div>
      </Card>

      {Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="rounded-lg border border-dusty-rose/40 bg-dusty-rose/5 p-4 text-sm text-dusty-rose"
        >
          Correct the highlighted fields before previewing your listing.
        </div>
      )}
      {formError && (
        <p role="alert" className="text-sm text-dusty-rose">
          {formError}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" size="lg" disabled={isReadingImages}>
          Preview listing
        </Button>
        <Link
          to="/profile"
          className="inline-flex min-h-12 items-center rounded-pill border border-border px-5 text-sm font-semibold text-primary hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Cancel
        </Link>
      </div>
    </form>
  )
}

export function ListItemPage() {
  const [searchParams] = useSearchParams()
  const requestedListingId = searchParams.get('edit')
  const userListings = useUserListings()
  const record = requestedListingId
    ? userListings.find(
        (item) =>
          item.listing.id === requestedListingId &&
          item.ownerId === DEMO_OWNER_ID,
      )
    : undefined

  if (requestedListingId && !record) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-dusty-rose">
          Listing unavailable
        </p>
        <h1 className="mt-4 font-serif text-4xl text-primary">
          This demo listing can’t be edited.
        </h1>
        <p className="mt-4 text-sm leading-6 text-muted-text">
          Only listings created by the current demo profile can be managed.
          The item may have been removed or may belong to another owner.
        </p>
        <Link
          to="/profile"
          className="mt-6 inline-flex min-h-11 items-center rounded-pill bg-primary px-5 text-sm font-semibold text-background hover:bg-primary-soft"
        >
          Return to My Listings
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        to="/profile"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to My Listings
      </Link>
      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-dusty-rose">
          {record ? 'Edit your local listing' : 'List your item'}
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-primary sm:text-5xl">
          {record ? 'Update your item details.' : 'Share something useful.'}
        </h1>
        <p className="mt-4 text-sm leading-6 text-muted-text">
          This is a local demonstration for the illustrative {DEMO_PROFILE.name}{' '}
          profile. Listing details and owner declarations are not independently
          verified, and nothing is sent to a server.
        </p>
      </header>
      <ListingEditor key={record?.listing.id ?? 'new-listing'} record={record} />
    </section>
  )
}
