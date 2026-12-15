import { ChevronDown, MapPin, Search } from 'lucide-react'
import { Button } from './ui/Button'

interface MarketplaceSearchProps {
  query: string
  onQueryChange: (query: string) => void
}

export function MarketplaceSearch({
  query,
  onQueryChange,
}: MarketplaceSearchProps) {
  return (
    <form
      role="search"
      aria-label="Rental search"
      className="mt-8 max-w-3xl rounded-card border border-forest/15 bg-cream p-2 shadow-soft"
      onSubmit={(event) => event.preventDefault()}
    >
      <fieldset className="flex flex-col gap-2 sm:flex-row">
        <legend className="sr-only">Search for rental items near Hyderabad</legend>

        <label className="flex min-h-12 flex-1 items-center gap-3 px-3">
          <Search aria-hidden="true" className="size-5 shrink-0 text-forest/55" />
          <span className="sr-only">Item to rent</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="What would you like to borrow?"
            className="w-full bg-transparent text-sm text-forest outline-none placeholder:text-forest/45"
          />
        </label>

        <label className="relative flex min-h-12 items-center gap-2 border-t border-forest/10 px-3 sm:border-l sm:border-t-0">
          <MapPin aria-hidden="true" className="size-5 shrink-0 text-forest/55" />
          <span className="sr-only">Rental location</span>
          <select
            aria-label="Rental location"
            disabled
            className="appearance-none bg-transparent pr-6 text-sm font-medium text-forest disabled:cursor-not-allowed"
          >
            <option>Hyderabad</option>
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 size-4 text-forest/55"
          />
        </label>

        <Button
          type="submit"
          size="lg"
          className="shrink-0"
        >
          Search
        </Button>
      </fieldset>
    </form>
  )
}
