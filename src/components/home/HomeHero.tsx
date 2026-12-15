import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MarketplaceSearch } from '../MarketplaceSearch'
import { useLocationPreference } from '../../hooks/useLocationPreference'

const popularSearches = [
  'Camera',
  'Projector',
  'Camping Gear',
  'Power Tools',
  'Event Setup',
] as const

function createBrowseUrl(query: string, location: string) {
  const searchParams = new URLSearchParams({
    q: query,
    location,
  })

  return `/browse?${searchParams.toString()}`
}

export function HomeHero() {
  const [query, setQuery] = useState('')
  const [selectedLocation, setSelectedLocation] = useLocationPreference()
  const navigate = useNavigate()

  const submitSearch = (trimmedQuery: string) => {
    navigate(createBrowseUrl(trimmedQuery, selectedLocation))
  }

  return (
    <section
      id="top"
      aria-labelledby="brand-heading"
      className="relative overflow-hidden border-b border-border"
    >
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 size-[420px] rounded-full bg-powder-blue/35"
      />
      <div
        aria-hidden="true"
        className="absolute -left-24 bottom-[-220px] size-[420px] rounded-[46%] bg-silver-mist/45"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-dusty-rose">
            Your neighbourhood rental community
          </p>
          <h1
            id="brand-heading"
            className="mt-5 max-w-3xl font-serif text-5xl leading-[1.02] tracking-tight text-primary sm:text-6xl lg:text-7xl"
          >
            Borrow what you need,
            <br />
            without buying it.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-text/70 sm:text-lg">
            Discover everyday items from people nearby. The Borrow Club makes
            temporary needs simpler, more affordable and more shared.
          </p>

          <MarketplaceSearch
            query={query}
            onQueryChange={setQuery}
            selectedLocation={selectedLocation}
            onLocationChange={setSelectedLocation}
            onSubmit={submitSearch}
          />

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-muted-text">
              Popular:
            </span>
            {popularSearches.map((chip) => (
              <Link
                key={chip}
                to={createBrowseUrl(chip, selectedLocation)}
                className="rounded-pill border border-border bg-warm-linen/55 px-3 py-1.5 text-xs text-text/70 hover:border-primary/30 hover:text-primary"
              >
                {chip}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
