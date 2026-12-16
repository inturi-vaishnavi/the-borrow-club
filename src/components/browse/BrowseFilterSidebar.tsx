import {
  BrowseFilterControls,
  type BrowseFilterControlsProps,
} from './BrowseFilterControls'

export function BrowseFilterSidebar({
  ...filterProps
}: Omit<BrowseFilterControlsProps, 'idPrefix'>) {
  return (
    <aside
      aria-label="Rental filters"
      className="hidden border-r border-border pr-6 lg:block"
    >
      <BrowseFilterControls {...filterProps} idPrefix="desktop" />
    </aside>
  )
}
