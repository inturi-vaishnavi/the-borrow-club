import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function ListItemBanner() {
  return (
    <section
      id="list-an-item"
      aria-labelledby="list-heading"
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10"
    >
      <div className="relative overflow-hidden rounded-[1.75rem] bg-primary px-6 py-10 text-background sm:px-10 lg:px-14">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-28 size-72 rounded-full border-[44px] border-accent/25"
        />
        <div className="relative grid gap-8 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              List & earn
            </p>
            <h2
              id="list-heading"
              className="mt-3 max-w-2xl font-serif text-3xl leading-tight sm:text-4xl"
            >
              Have something useful at home?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-background/70">
              Use one account to borrow and lend. List useful items you own and
              earn when they are not in use.
            </p>
          </div>
          <Link
            to="/list-item"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-primary hover:bg-butter-yellow/90"
          >
            List an item
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
