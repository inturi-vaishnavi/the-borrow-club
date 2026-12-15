import { useParams } from 'react-router-dom'
import { PlaceholderPage } from './PlaceholderPage'

export function ItemDetailsPage() {
  const { id } = useParams<{ id: string }>()

  return (
    <PlaceholderPage
      eyebrow="Item details"
      title="Rental item details"
      description={`Details for item "${id ?? 'unknown'}" will be available here in a future milestone.`}
    />
  )
}
