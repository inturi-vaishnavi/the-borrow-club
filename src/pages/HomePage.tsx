import { useMemo, useState } from 'react'
import { CategorySection } from '../components/home/CategorySection'
import { FeaturedRentals } from '../components/home/FeaturedRentals'
import { HomeHero } from '../components/home/HomeHero'
import { HowItWorks } from '../components/home/HowItWorks'
import { ListItemBanner } from '../components/home/ListItemBanner'
import {
  categoryListingCategoryLabels,
  featuredRentals,
} from '../data/marketplace'

export function HomePage() {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredRentals = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return featuredRentals.filter((item) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [item.name, item.category, item.description].some((text) =>
          text.toLowerCase().includes(normalizedQuery),
        )
      const listingCategoryLabels =
        selectedCategory === null
          ? []
          : categoryListingCategoryLabels[selectedCategory] ?? []
      const matchesCategory =
        selectedCategory === null ||
        listingCategoryLabels.includes(item.category)

      return matchesQuery && matchesCategory
    })
  }, [query, selectedCategory])

  const handleCategorySelect = (category: string) => {
    setSelectedCategory((currentCategory) =>
      currentCategory === category ? null : category,
    )
  }

  const resetFilters = () => {
    setQuery('')
    setSelectedCategory(null)
  }

  return (
    <>
      <HomeHero query={query} onQueryChange={setQuery} />
      <FeaturedRentals
        items={filteredRentals}
        query={query}
        selectedCategory={selectedCategory}
        onResetFilters={resetFilters}
      />
      <CategorySection
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
      />
      <HowItWorks />
      <ListItemBanner />
    </>
  )
}
