import { Navigate, useParams } from 'react-router-dom'
import { BrowseLayout } from '../components/browse/BrowseLayout'
import { categories } from '../data/categories'

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>()
  const category = categories.find((item) => item.slug === slug)

  if (!category) {
    return <Navigate to="/browse" replace />
  }

  return <BrowseLayout category={category} />
}
