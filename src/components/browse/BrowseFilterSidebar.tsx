import type { LocationOption } from '../../hooks/useLocationPreference'

interface BrowseFilterSidebarProps {
  selectedLocation: LocationOption
}

const filterSections = [
  {
    label: 'Price per day',
    detail: 'Daily price range will be available in the next milestone.',
  },
  {
    label: 'Condition',
    detail: 'Condition options will be available in the next milestone.',
  },
  {
    label: 'Owner rating',
    detail: 'Rating options will be available in the next milestone.',
  },
  {
    label: 'Availability',
    detail: 'Date availability will be available in the next milestone.',
  },
] as const

export function BrowseFilterSidebar({
  selectedLocation,
}: BrowseFilterSidebarProps) {
  return (
    <aside
      aria-label="Rental filters"
      className="hidden border-r border-border pr-6 lg:block"
    >
      <div>
        <h2 className="font-serif text-xl text-primary">Filters</h2>
        <p className="mt-2 text-sm leading-6 text-muted-text">
          Filter controls will be added in the next milestone.
        </p>
      </div>

      <div className="mt-6 border-t border-border">
        <section className="border-b border-border py-5">
          <h3 className="text-sm font-semibold text-primary">Location</h3>
          <p className="mt-2 text-sm text-muted-text">{selectedLocation}</p>
        </section>

        {filterSections.map((section) => (
          <section key={section.label} className="border-b border-border py-5">
            <h3 className="text-sm font-semibold text-primary">
              {section.label}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-text">
              {section.detail}
            </p>
          </section>
        ))}
      </div>
    </aside>
  )
}
