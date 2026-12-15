import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-warm">
          404
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-forest sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-6 text-base leading-7 text-forest/70">
          The page you requested does not exist.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex h-11 items-center rounded-pill bg-forest px-5 text-sm font-medium text-cream"
        >
          Back to home
        </Link>
      </div>
    </section>
  )
}
