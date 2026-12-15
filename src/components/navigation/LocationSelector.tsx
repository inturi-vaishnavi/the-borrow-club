import { ChevronDown, MapPin } from 'lucide-react'
import {
  LOCATION_OPTIONS,
  type LocationOption,
} from '../../hooks/useLocationPreference'

interface LocationSelectorProps {
  value: LocationOption
  onChange: (location: LocationOption) => void
  compact?: boolean
}

export function LocationSelector({
  value,
  onChange,
  compact = false,
}: LocationSelectorProps) {
  return (
    <label
      className={
        compact
          ? 'flex min-h-11 items-center gap-2 rounded-lg border border-border bg-background px-3'
          : 'flex items-center gap-1.5'
      }
    >
      <MapPin aria-hidden="true" className="size-4 shrink-0 text-muted-text" />
      <span className="sr-only">Select your location</span>
      <select
        aria-label="Select your location"
        value={value}
        onChange={(event) => {
          const selectedOption = LOCATION_OPTIONS.find(
            (option) => option === event.target.value,
          )

          if (selectedOption) onChange(selectedOption)
        }}
        className="max-w-full appearance-none bg-transparent pr-5 text-sm font-medium text-text outline-none"
      >
        {LOCATION_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option === 'Hyderabad'
              ? 'Hyderabad (All locations)'
              : option}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none -ml-4 size-3.5 text-muted-text"
      />
    </label>
  )
}
