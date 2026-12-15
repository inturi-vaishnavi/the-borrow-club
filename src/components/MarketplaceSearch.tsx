import { useState, type FormEvent } from 'react'
import { Search } from 'lucide-react'
import type { LocationOption } from '../hooks/useLocationPreference'
import { LocationSelector } from './navigation/LocationSelector'
import { Button } from './ui/Button'

interface MarketplaceSearchProps {
  query: string
  onQueryChange: (query: string) => void
  selectedLocation: LocationOption
  onLocationChange: (location: LocationOption) => void
  onSubmit: (query: string) => void
}

export function MarketplaceSearch({
  query,
  onQueryChange,
  selectedLocation,
  onLocationChange,
  onSubmit,
}: MarketplaceSearchProps) {
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedQuery = query.trim()

    if (!trimmedQuery) {
      setError('Enter an item to search.')
      return
    }

    setError('')
    onSubmit(trimmedQuery)
  }

  return (
    <form
      role="search"
      aria-label="Rental search"
      className="mt-8 max-w-3xl rounded-card border border-border bg-surface p-2 shadow-soft"
      onSubmit={handleSubmit}
    >
      <fieldset className="flex flex-col gap-2 sm:flex-row">
        <legend className="sr-only">Search for rental items</legend>

        <label className="flex min-h-12 flex-1 items-center gap-3 px-3">
          <Search aria-hidden="true" className="size-5 shrink-0 text-muted-text" />
          <span className="sr-only">Item to rent</span>
          <input
            id="marketplace-search-query"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'marketplace-search-error' : undefined}
            placeholder="What would you like to borrow?"
            className="w-full bg-transparent text-sm text-text outline-none placeholder:text-muted-text"
          />
        </label>

        <div className="flex min-h-12 items-center border-t border-border px-3 sm:border-l sm:border-t-0">
          <LocationSelector
            value={selectedLocation}
            onChange={onLocationChange}
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="shrink-0"
        >
          Search
        </Button>
      </fieldset>
      {error && (
        <p
          id="marketplace-search-error"
          role="alert"
          className="px-3 pb-2 text-sm text-dusty-rose"
        >
          {error}
        </p>
      )}
    </form>
  )
}
