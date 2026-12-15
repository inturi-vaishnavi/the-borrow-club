import { useEffect, useState } from 'react'

export const LOCATION_OPTIONS = [
  'Hyderabad',
  'Gachibowli',
  'Kondapur',
  'Miyapur',
  'Kukatpally',
  'Banjara Hills',
] as const

export type LocationOption = (typeof LOCATION_OPTIONS)[number]

const LOCATION_STORAGE_KEY = 'the-borrow-club-location'

function isLocationOption(value: string): value is LocationOption {
  return LOCATION_OPTIONS.some((option) => option === value)
}

function readStoredLocation(): LocationOption {
  try {
    const storedLocation = window.localStorage.getItem(LOCATION_STORAGE_KEY)

    if (storedLocation && isLocationOption(storedLocation)) {
      return storedLocation
    }
  } catch (error) {
    console.warn('Unable to read the saved location preference.', error)
  }

  return 'Hyderabad'
}

export function useLocationPreference() {
  const [selectedLocation, setSelectedLocation] =
    useState<LocationOption>(readStoredLocation)

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCATION_STORAGE_KEY, selectedLocation)
    } catch (error) {
      console.warn('Unable to save the location preference.', error)
    }
  }, [selectedLocation])

  return [selectedLocation, setSelectedLocation] as const
}
