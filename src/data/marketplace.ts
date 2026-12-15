import type { ProductCardProps } from '../components/ProductCard'
import { categories } from './categories'

export const popularCategories = categories.map((category) => ({
  id: category.slug,
  name: category.name,
  iconName: category.iconName,
  filterValue: category.slug,
  tone: category.tone ?? 'cream',
}))

export const categoryListingCategoryLabels: Readonly<
  Record<string, readonly string[]>
> = {
  'photography-electronics': ['Cameras', 'Projectors'],
  'home-appliances': ['Home & Kitchen'],
  'occasion-wear': [],
  'events-party-supplies': ['Event supplies'],
  'tools-diy': ['Power tools'],
  'sports-fitness': [],
  'travel-essentials': ['Camping'],
  'baby-family-essentials': [],
}

export const featuredRentals: ProductCardProps[] = [
  {
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Canon DSLR camera with a lens',
    name: 'Canon DSLR Camera',
    category: 'Cameras',
    description:
      'A reliable DSLR camera for weddings, portraits and weekend shoots.',
    dailyRentalPrice: 850,
    location: 'Gachibowli',
  },
  {
    image:
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Home projector set up for a movie screening',
    name: 'Epson Home Projector',
    category: 'Projectors',
    description:
      'A bright HD projector for movie nights, presentations and match screenings.',
    dailyRentalPrice: 1200,
    location: 'Kondapur',
  },
  {
    image:
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Cordless drill and tools on a workbench',
    name: 'Cordless Drill',
    category: 'Power tools',
    description:
      'A cordless drill toolkit for furniture assembly, repairs and home DIY.',
    dailyRentalPrice: 450,
    location: 'Miyapur',
  },
  {
    image:
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Camping tent pitched outdoors',
    name: 'Camping Tent (4 Person)',
    category: 'Camping',
    description:
      'A four-person tent for weekend camping and outdoor trips.',
    dailyRentalPrice: 650,
    location: 'Kukatpally',
  },
  {
    image:
      'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Stand mixer on a kitchen counter',
    name: 'Stand Mixer',
    category: 'Event supplies',
    description:
      'A kitchen stand mixer for baking, hosting and large family meals.',
    dailyRentalPrice: 1100,
    location: 'Banjara Hills',
  },
]
