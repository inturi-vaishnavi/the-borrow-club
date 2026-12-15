import { CategoryCard } from '../CategoryCard'
import { categories } from '../../data/categories'

export function CategorySection() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between gap-6">
          <h2
            id="categories-heading"
            className="font-serif text-3xl text-primary sm:text-4xl"
          >
            Browse by category
          </h2>
          <span className="hidden text-sm font-medium text-muted-text sm:inline">
            Explore all categories
          </span>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((category) => (
            <CategoryCard
              key={category.slug}
              name={category.name}
              iconName={category.iconName}
              tone={category.tone ?? 'cream'}
              to={`/categories/${category.slug}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
