import { featuredRentals } from '../../data/marketplace'
import { ProductCard } from '../ProductCard'

export function FeaturedRentals() {
  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="border-b border-forest/10"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between gap-6">
          <h2
            id="explore-heading"
            className="font-serif text-3xl text-forest sm:text-4xl"
          >
            Featured rentals in Hyderabad
          </h2>
          <span className="hidden text-sm font-medium text-forest/65 sm:inline">
            View all items →
          </span>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {featuredRentals.map((item) => (
            <ProductCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
