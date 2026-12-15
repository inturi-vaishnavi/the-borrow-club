import { useParams } from 'react-router-dom'
import { PlaceholderPage } from './PlaceholderPage'

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>()
  const categoryName = slug
    ? slug
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
    : 'Category'

  return (
    <PlaceholderPage
      eyebrow="Category"
      title={categoryName}
      description="Category-specific rental listings will be available here in a future milestone."
    />
  )
}
