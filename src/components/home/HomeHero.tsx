import { MarketplaceSearch } from '../MarketplaceSearch'

interface HomeHeroProps {
  query: string
  onQueryChange: (query: string) => void
}

export function HomeHero({ query, onQueryChange }: HomeHeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="brand-heading"
      className="relative overflow-hidden border-b border-forest/10"
    >
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 size-[420px] rounded-full bg-sage-soft/70"
      />
      <div
        aria-hidden="true"
        className="absolute -left-24 bottom-[-220px] size-[420px] rounded-[46%] bg-sage-soft/55"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-warm">
            Your neighbourhood rental community
          </p>
          <h1
            id="brand-heading"
            className="mt-5 max-w-3xl font-serif text-5xl leading-[1.02] tracking-tight text-forest sm:text-6xl lg:text-7xl"
          >
            Everyday things,
            <br />
            for life&apos;s occasions.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-forest/70 sm:text-lg">
            Borrow what you need, from people around you. Save money, space and
            resources.
          </p>

          <MarketplaceSearch query={query} onQueryChange={onQueryChange} />

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-forest/65">
              Popular:
            </span>
            {['Camera', 'Projector', 'Camping Gear', 'Power Tools', 'Event Setup'].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-pill border border-forest/15 bg-cream-strong/55 px-3 py-1.5 text-xs text-forest/70"
                >
                  {chip}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
