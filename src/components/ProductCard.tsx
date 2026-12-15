import { MapPin } from 'lucide-react'
import { Badge } from './ui/Badge'
import { Card } from './ui/Card'

export interface ProductCardProps {
  image: string
  imageAlt: string
  name: string
  category: string
  description: string
  dailyRentalPrice: number
  location: string
}

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function ProductCard({
  image,
  imageAlt,
  name,
  category,
  dailyRentalPrice,
  location,
}: ProductCardProps) {
  return (
    <article aria-label={name}>
      <Card className="h-full overflow-hidden bg-cream">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover"
        />
        <div className="p-5 sm:p-6">
          <Badge className="hidden sm:inline-flex">{category}</Badge>
          <h3 className="mt-0 font-serif text-base font-semibold leading-5 text-forest sm:mt-4 sm:text-lg">
            {name}
          </h3>
          <div className="mt-3 flex flex-col gap-2 sm:mt-4">
            <p className="text-sm text-forest/70">
              <span className="font-semibold text-forest">
                {currencyFormatter.format(dailyRentalPrice)}
              </span>{' '}
              / day
            </p>
            <p className="flex items-center gap-1 text-xs text-forest/65">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              <span>{location}</span>
            </p>
          </div>
        </div>
      </Card>
    </article>
  )
}
