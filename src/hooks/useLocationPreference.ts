import { useCallback, useSyncExternalStore } from 'react'
import {
  LEGACY_LOCATION_STORAGE_KEY,
  LOCAL_STORAGE_KEYS,
  readVersionedStorage,
  writeVersionedStorage,
} from '../lib/storage'
import type { StorageValidationResult } from '../lib/storage'

export const LOCATION_OPTIONS = [
  'Hyderabad',
  'Gachibowli',
  'Kondapur',
  'Miyapur',
  'Kukatpally',
  'Banjara Hills',
] as const

export type LocationOption = (typeof LOCATION_OPTIONS)[number]

const LOCATION_STORAGE_KEY = LOCAL_STORAGE_KEYS.location
const DEFAULT_LOCATION: LocationOption = 'Hyderabad'
const locationListeners = new Set<() => void>()
let currentLocation = readStoredLocation()

function isLocationOption(value: string): value is LocationOption {
  return LOCATION_OPTIONS.some((option) => option === value)
}

function validateLocation(
  value: unknown,
): StorageValidationResult<LocationOption> {
  return typeof value === 'string' && isLocationOption(value)
    ? { data: value, status: 'ready' }
    : { data: DEFAULT_LOCATION, status: 'malformed' }
}

function readStoredLocation(): LocationOption {
  return readVersionedStorage(
    LOCATION_STORAGE_KEY,
    DEFAULT_LOCATION,
    validateLocation,
    {
      key: LEGACY_LOCATION_STORAGE_KEY,
      validate: validateLocation,
    },
  ).data
}

function subscribeToLocation(listener: () => void) {
  locationListeners.add(listener)

  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === LOCATION_STORAGE_KEY ||
      event.key === LEGACY_LOCATION_STORAGE_KEY ||
      event.key === null
    ) {
      currentLocation = readStoredLocation()
      listener()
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
  if (!writeVersionedStorage(LOCATION_STORAGE_KEY, location)) return

  currentLocation = location
  locationListeners.forEach((listener) => listener())
}

export function resetLocationPreference() {
  currentLocation = DEFAULT_LOCATION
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
