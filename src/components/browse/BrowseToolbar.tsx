interface BrowseToolbarProps {
  resultCount: number
}

export function BrowseToolbar({ resultCount }: BrowseToolbarProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
      <p aria-live="polite" className="text-sm text-muted-text">
        {resultCount} {resultCount === 1 ? 'rental' : 'rentals'} found
      </p>

      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="min-h-11 rounded-pill border border-border px-4 text-sm font-medium text-muted-text disabled:cursor-not-allowed lg:hidden"
        >
          Filters · Coming soon
        </button>

        <label className="flex items-center gap-2 text-sm text-muted-text">
          <span>Sort</span>
          <select
            aria-label="Sort rentals"
            disabled
            className="min-h-11 rounded-lg border border-border bg-surface px-3 text-sm text-muted-text disabled:cursor-not-allowed"
          >
            <option>Featured</option>
          </select>
        </label>
      </div>
    </div>
  )
}
