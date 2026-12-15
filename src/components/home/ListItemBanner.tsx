import { ArrowRight } from 'lucide-react'

export function ListItemBanner() {
  return (
    <section
      id="list-an-item"
      aria-labelledby="list-heading"
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10"
    >
      <div className="relative overflow-hidden rounded-[1.75rem] bg-forest px-6 py-10 text-cream sm:px-10 lg:px-14">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-28 size-72 rounded-full border-[44px] border-sage/25"
        />
        <div className="relative grid gap-8 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
              List & earn
            </p>
            <h2
              id="list-heading"
              className="mt-3 max-w-2xl font-serif text-3xl leading-tight sm:text-4xl"
            >
              Have something useful at home?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-cream/70">
              List it on The Borrow Club and earn from what you already own.
            </p>
          </div>
          <span
            aria-disabled="true"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-cream px-6 text-sm font-semibold text-forest"
          >
            List an item
            <ArrowRight aria-hidden="true" className="size-4" />
          </span>
        </div>
      </div>
    </section>
  )
}
