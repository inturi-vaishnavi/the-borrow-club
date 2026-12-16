import type { RefObject } from 'react'
import {
  isBrowseSortOption,
  type BrowseSortOption,
} from '../../lib/browseFilters'

interface BrowseToolbarProps {
  resultCount: number
  sort: BrowseSortOption
  activeFilterCount: number
  onSortChange: (sort: BrowseSortOption) => void
  onOpenFilters: () => void
  filterButtonRef: RefObject<HTMLButtonElement | null>
}

export function BrowseToolbar({
  resultCount,
  sort,
  activeFilterCount,
  onSortChange,
  onOpenFilters,
  filterButtonRef,
}: BrowseToolbarProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
      <p aria-live="polite" className="text-sm text-muted-text">
        {resultCount} {resultCount === 1 ? 'rental' : 'rentals'} found
      </p>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <button
          ref={filterButtonRef}
          type="button"
          onClick={onOpenFilters}
          aria-haspopup="dialog"
          className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-border px-4 text-sm font-medium text-primary hover:border-primary/40 lg:hidden"
        >
          Filters
          {activeFilterCount > 0 && (
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary text-xs text-background">
              {activeFilterCount}
            </span>
          )}
        </button>

        <label className="flex items-center gap-2 text-sm text-muted-text">
          <span>Sort</span>
          <select
            aria-label="Sort rentals"
            value={sort}
            onChange={(event) => {
              const value = event.target.value
              if (isBrowseSortOption(value)) onSortChange(value)
            }}
            className="min-h-11 rounded-lg border border-border bg-surface px-3 text-sm text-text outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          >
            <option value="relevance">Relevance</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>
    </div>
  )
}
