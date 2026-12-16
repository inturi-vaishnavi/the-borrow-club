import type { ListingCondition } from '../../types/marketplace'
import { listingConditionOptions } from '../../types/marketplace'
import type { LocationOption } from '../../hooks/useLocationPreference'
import { isListingCondition } from '../../lib/browseFilters'
import { LocationSelector } from '../navigation/LocationSelector'

export interface BrowseFilterControlsProps {
  idPrefix: string
  selectedLocation: LocationOption
  onLocationChange: (location: LocationOption) => void
  minPrice: string
  maxPrice: string
  condition: ListingCondition | ''
  invalidPriceRange: boolean
  onMinPriceChange: (value: string) => void
  onMaxPriceChange: (value: string) => void
  onConditionChange: (value: ListingCondition | '') => void
  onClearAll: () => void
}

const inputClassName =
  'min-h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20'

export function BrowseFilterControls({
  idPrefix,
  selectedLocation,
  onLocationChange,
  minPrice,
  maxPrice,
  condition,
  invalidPriceRange,
  onMinPriceChange,
  onMaxPriceChange,
  onConditionChange,
  onClearAll,
}: BrowseFilterControlsProps) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl text-primary">Filters</h2>
          <p className="mt-1 text-sm text-muted-text">
            Refine the sample collection
          </p>
        </div>
        <button
          type="button"
          onClick={onClearAll}
          className="min-h-11 text-sm font-semibold text-primary underline decoration-border underline-offset-4 hover:decoration-primary"
        >
          Clear all
        </button>
      </div>

      <div className="mt-5 border-t border-border">
        <section className="border-b border-border py-5">
          <h3 className="mb-3 text-sm font-semibold text-primary">Location</h3>
          <LocationSelector
            value={selectedLocation}
            onChange={onLocationChange}
            compact
          />
          <p className="mt-2 text-xs leading-5 text-muted-text">
            {selectedLocation === 'Hyderabad'
              ? 'Showing all listed Hyderabad localities.'
              : `Showing listings in ${selectedLocation}.`}
          </p>
        </section>

        <section className="border-b border-border py-5">
          <h3 className="mb-3 text-sm font-semibold text-primary">
            Price per day
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs font-medium text-muted-text">
              Minimum
              <input
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={minPrice}
                aria-invalid={invalidPriceRange}
                aria-describedby={
                  invalidPriceRange ? `${idPrefix}-price-range-error` : undefined
                }
                onChange={(event) => onMinPriceChange(event.target.value)}
                className={`${inputClassName} mt-1`}
                placeholder="No min"
              />
            </label>
            <label className="text-xs font-medium text-muted-text">
              Maximum
              <input
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={maxPrice}
                aria-invalid={invalidPriceRange}
                aria-describedby={
                  invalidPriceRange ? `${idPrefix}-price-range-error` : undefined
                }
                onChange={(event) => onMaxPriceChange(event.target.value)}
                className={`${inputClassName} mt-1`}
                placeholder="No max"
              />
            </label>
          </div>
          {(minPrice || maxPrice) && (
            <div className="mt-2 flex gap-4">
              {minPrice && (
                <button
                  type="button"
                  onClick={() => onMinPriceChange('')}
                  className="min-h-9 text-xs text-primary underline underline-offset-2"
                >
                  Clear minimum
                </button>
              )}
              {maxPrice && (
                <button
                  type="button"
                  onClick={() => onMaxPriceChange('')}
                  className="min-h-9 text-xs text-primary underline underline-offset-2"
                >
                  Clear maximum
                </button>
              )}
            </div>
          )}
          {invalidPriceRange && (
            <p
              id={`${idPrefix}-price-range-error`}
              role="alert"
              className="mt-2 text-xs leading-5 text-dusty-rose"
            >
              Minimum price is higher than maximum price. Adjust either amount
              to see matching rentals.
            </p>
          )}
          <p className="mt-2 text-xs leading-5 text-muted-text">
            Enter non-negative daily prices in rupees.
          </p>
        </section>

        <section className="border-b border-border py-5">
          <label
            htmlFor={`${idPrefix}-browse-condition`}
            className="mb-3 block text-sm font-semibold text-primary"
          >
            Condition
          </label>
          <select
            id={`${idPrefix}-browse-condition`}
            value={condition}
            onChange={(event) =>
              onConditionChange(
                isListingCondition(event.target.value)
                  ? event.target.value
                  : '',
              )
            }
            className={inputClassName}
          >
            <option value="">All conditions</option>
            {listingConditionOptions.map((listingCondition) => (
              <option key={listingCondition} value={listingCondition}>
                {listingCondition}
              </option>
            ))}
          </select>
        </section>

        <section className="border-b border-border py-5">
          <h3 className="text-sm font-semibold text-primary">Owner rating</h3>
          <p className="mt-2 text-xs leading-5 text-muted-text">
            Rating filters are unavailable because the current sample listings
            do not include owner ratings.
          </p>
        </section>

        <section className="py-5">
          <h3 className="text-sm font-semibold text-primary">Availability</h3>
          <p className="mt-2 text-xs leading-5 text-muted-text">
            Date filtering is deferred; these samples do not provide usable
            booking calendars.
          </p>
        </section>
      </div>
    </div>
  )
}
