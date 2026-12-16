import { NavLink, useSearchParams } from 'react-router-dom'
import { categories } from '../../data/categories'
import { cn } from '../../lib/cn'
import { CategoryIcon } from '../navigation/CategoryIcon'

interface BrowseCategoryNavProps {
  activeCategorySlug?: string
}

export function BrowseCategoryNav({
  activeCategorySlug,
}: BrowseCategoryNavProps) {
  const [searchParams] = useSearchParams()
  const search = searchParams.toString()

  return (
    <nav aria-label="Browse categories" className="border-y border-border">
      <div className="-mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
        <div className="flex min-w-max items-center gap-2 py-3">
          <NavLink
            to={{ pathname: '/browse', search: search ? `?${search}` : '' }}
            end
            className={({ isActive }) =>
              cn(
                'inline-flex min-h-11 items-center rounded-pill border px-4 text-sm font-medium transition-colors',
                isActive
                  ? 'border-primary bg-primary text-background'
                  : 'border-border bg-surface text-primary hover:border-primary/30',
              )
            }
          >
            All Items
          </NavLink>

          {categories.map((category) => {
            const isActive = activeCategorySlug === category.slug

            return (
              <NavLink
                key={category.slug}
                to={{
                  pathname: `/categories/${category.slug}`,
                  search: search ? `?${search}` : '',
                }}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-11 items-center gap-2 rounded-pill border px-4 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-primary bg-primary text-background'
                    : 'border-border bg-surface text-primary hover:border-primary/30',
                )}
              >
                <CategoryIcon
                  iconName={category.iconName}
                  className="size-4"
                />
                {category.name}
              </NavLink>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
