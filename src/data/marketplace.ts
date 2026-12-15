import type { MarketplaceListing } from '../types/marketplace'
import { categories } from './categories'

export const popularCategories = categories.map((category) => ({
  id: category.slug,
  name: category.name,
  iconName: category.iconName,
  filterValue: category.slug,
  tone: category.tone ?? 'cream',
}))

export const featuredRentals: MarketplaceListing[] = [
  {
    id: 'canon-dslr-camera-gachibowli',
    title: 'Canon DSLR Camera',
    categorySlug: 'photography-electronics',
    subcategorySlug: 'cameras',
    description:
      'A reliable DSLR camera for weddings, portraits and weekend shoots.',
    dailyPriceInr: 850,
    securityDepositInr: 2500,
    minimumRentalDays: 1,
    condition: 'Good',
    city: 'Hyderabad',
    locality: 'Gachibowli',
    images: [
      {
        url:
          'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
        alt: 'Canon DSLR camera with a lens',
        isPrimary: true,
      },
    ],
    includedAccessories: ['Camera body', 'Standard lens', 'Battery'],
    rentalTerms: [
      'Return the camera with the supplied accessories.',
      'Report any damage before the rental begins.',
    ],
    availability: {
      unavailableDateRanges: [],
    },
    owner: {
      id: 'sample-owner-canon-dslr',
      name: 'Illustrative Sample Owner',
      locality: 'Gachibowli',
    },
  },
  {
    id: 'epson-home-projector-kondapur',
    title: 'Epson Home Projector',
    categorySlug: 'photography-electronics',
    subcategorySlug: 'projectors',
    description:
      'A bright HD projector for movie nights, presentations and match screenings.',
    dailyPriceInr: 1200,
    securityDepositInr: 3500,
    minimumRentalDays: 1,
    condition: 'Good',
    city: 'Hyderabad',
    locality: 'Kondapur',
    images: [
      {
        url:
          'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=85',
        alt: 'Home projector set up for a movie screening',
        isPrimary: true,
      },
    ],
    includedAccessories: ['Projector', 'HDMI cable', 'Power cable'],
    rentalTerms: [
      'Return the projector and cables together.',
      'Keep the projector dry and handle it with care.',
    ],
    availability: {
      unavailableDateRanges: [],
    },
    owner: {
      id: 'sample-owner-epson-projector',
      name: 'Illustrative Sample Owner',
      locality: 'Kondapur',
    },
  },
  {
    id: 'cordless-drill-miyapur',
    title: 'Cordless Drill',
    categorySlug: 'tools-diy',
    subcategorySlug: 'power-tools',
    description:
      'A cordless drill toolkit for furniture assembly, repairs and home DIY.',
    dailyPriceInr: 450,
    securityDepositInr: 1500,
    minimumRentalDays: 1,
    condition: 'Good',
    city: 'Hyderabad',
    locality: 'Miyapur',
    images: [
      {
        url:
          'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=85',
        alt: 'Cordless drill and tools on a workbench',
        isPrimary: true,
      },
    ],
    includedAccessories: ['Cordless drill', 'Battery', 'Basic drill bits'],
    rentalTerms: [
      'Return the drill with the battery charged.',
      'Use the drill only for its intended household tasks.',
    ],
    availability: {
      unavailableDateRanges: [],
    },
    owner: {
      id: 'sample-owner-cordless-drill',
      name: 'Illustrative Sample Owner',
      locality: 'Miyapur',
    },
  },
  {
    id: 'camping-tent-four-person-kukatpally',
    title: 'Camping Tent (4 Person)',
    categorySlug: 'travel-essentials',
    subcategorySlug: 'camping-gear',
    description:
      'A four-person tent for weekend camping and outdoor trips.',
    dailyPriceInr: 650,
    securityDepositInr: 2000,
    minimumRentalDays: 2,
    condition: 'Good',
    city: 'Hyderabad',
    locality: 'Kukatpally',
    images: [
      {
        url:
          'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=85',
        alt: 'Camping tent pitched outdoors',
        isPrimary: true,
      },
    ],
    includedAccessories: ['Tent body', 'Rainfly', 'Tent pegs'],
    rentalTerms: [
      'Return the tent clean and dry.',
      'Do not use the tent in unsafe weather conditions.',
    ],
    availability: {
      unavailableDateRanges: [],
    },
    owner: {
      id: 'sample-owner-camping-tent',
      name: 'Illustrative Sample Owner',
      locality: 'Kukatpally',
    },
  },
  {
    id: 'stand-mixer-banjara-hills',
    title: 'Stand Mixer',
    categorySlug: 'home-appliances',
    subcategorySlug: 'kitchen-appliances',
    description:
      'A kitchen stand mixer for baking, hosting and large family meals.',
    dailyPriceInr: 1100,
    securityDepositInr: 3000,
    minimumRentalDays: 1,
    condition: 'Like new',
    city: 'Hyderabad',
    locality: 'Banjara Hills',
    images: [
      {
        url:
          'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=85',
        alt: 'Stand mixer on a kitchen counter',
        isPrimary: true,
      },
    ],
    includedAccessories: ['Stand mixer', 'Mixing bowl', 'Flat beater'],
    rentalTerms: [
      'Clean the mixer and accessories before returning.',
      'Use the mixer only with the supplied accessories.',
    ],
    availability: {
      unavailableDateRanges: [],
    },
    owner: {
      id: 'sample-owner-stand-mixer',
      name: 'Illustrative Sample Owner',
      locality: 'Banjara Hills',
    },
  },
]
