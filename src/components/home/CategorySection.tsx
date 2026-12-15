import { CategoryCard } from '../CategoryCard'
import { popularCategories } from '../../data/marketplace'

interface CategorySectionProps {
  selectedCategory: string | null
  onCategorySelect: (category: string) => void
}

export function CategorySection({
  selectedCategory,
  onCategorySelect,
}: CategorySectionProps) {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-b border-forest/10"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between gap-6">
          <h2
            id="categories-heading"
            className="font-serif text-3xl text-forest sm:text-4xl"
          >
            Browse by category
          </h2>
          <span className="hidden text-sm font-medium text-forest/65 sm:inline">
            View all categories →
          </span>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {popularCategories.map((category) => (
            <CategoryCard
              key={category.id}
              name={category.name}
              iconName={category.iconName}
              tone={category.tone}
              filterValue={category.filterValue}
              isSelected={selectedCategory === category.filterValue}
              onSelect={onCategorySelect}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
