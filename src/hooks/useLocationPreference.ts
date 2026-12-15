import { useCallback, useSyncExternalStore } from 'react'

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
const DEFAULT_LOCATION: LocationOption = 'Hyderabad'
const locationListeners = new Set<() => void>()
let currentLocation = readStoredLocation()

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

  return DEFAULT_LOCATION
}

function subscribeToLocation(listener: () => void) {
  locationListeners.add(listener)

  const handleStorage = (event: StorageEvent) => {
    if (event.key === LOCATION_STORAGE_KEY && event.newValue) {
      if (isLocationOption(event.newValue)) {
        currentLocation = event.newValue
        listener()
      }
    }
  }

  window.addEventListener('storage', handleStorage)

  return () => {
    locationListeners.delete(listener)
    window.removeEventListener('storage', handleStorage)
  }
}

function getLocationSnapshot() {
  return currentLocation
}

function setLocationPreference(location: LocationOption) {
  currentLocation = location

  try {
    window.localStorage.setItem(LOCATION_STORAGE_KEY, location)
  } catch (error) {
    console.warn('Unable to save the location preference.', error)
  }

  locationListeners.forEach((listener) => listener())
}

export function useLocationPreference() {
  const selectedLocation = useSyncExternalStore(
    subscribeToLocation,
    getLocationSnapshot,
    () => DEFAULT_LOCATION,
  )
  const setSelectedLocation = useCallback(
    (location: LocationOption) => setLocationPreference(location),
    [],
  )

  return [selectedLocation, setSelectedLocation] as const
}
