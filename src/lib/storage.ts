import type { LocalDataStatus } from '../types/localData'

export const STORAGE_SCHEMA_VERSION = 1

export const LOCAL_STORAGE_KEYS = {
  location: 'the-borrow-club-location-v1',
  userListings: 'the-borrow-club-user-listings-v1',
  rentalRequests: 'the-borrow-club-rental-requests-v1',
} as const

export const LEGACY_LOCATION_STORAGE_KEY = 'the-borrow-club-location'

interface StorageEnvelope<T> {
  schemaVersion: typeof STORAGE_SCHEMA_VERSION
  data: T
}

export interface StorageValidationResult<T> {
  data: T
  status: 'ready' | 'malformed'
}

export interface StorageReadResult<T> {
  data: T
  status: LocalDataStatus
}

type StorageValidator<T> = (value: unknown) => StorageValidationResult<T>

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parseStoredValue(raw: string): unknown {
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function writeEnvelope<T>(key: string, data: T): boolean {
  if (typeof window === 'undefined') return false

  const envelope: StorageEnvelope<T> = {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    data,
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(envelope))
    return true
  } catch (error) {
    console.warn(`Unable to save browser-local data for ${key}.`, error)
    return false
  }
}

function removeStorageKey(key: string): boolean {
  if (typeof window === 'undefined') return false

  try {
    window.localStorage.removeItem(key)
    return true
  } catch (error) {
    console.warn(`Unable to remove browser-local data for ${key}.`, error)
    return false
  }
}

export function readVersionedStorage<T>(
  key: string,
  fallback: T,
  validate: StorageValidator<T>,
  legacy?: {
    key: string
    validate: StorageValidator<T>
  },
): StorageReadResult<T> {
  if (typeof window === 'undefined') {
    return { data: fallback, status: 'unavailable' }
  }

  let raw: string | null
  try {
    raw = window.localStorage.getItem(key)
  } catch (error) {
    console.warn(`Unable to read browser-local data for ${key}.`, error)
    return { data: fallback, status: 'unavailable' }
  }

  if (raw === null && legacy) {
    let legacyRaw: string | null
    try {
      legacyRaw = window.localStorage.getItem(legacy.key)
    } catch (error) {
      console.warn(
        `Unable to read legacy browser-local data for ${legacy.key}.`,
        error,
      )
      return { data: fallback, status: 'unavailable' }
    }

    if (legacyRaw !== null) {
      const legacyResult = legacy.validate(legacyRaw)
      if (legacyResult.status === 'ready') {
        const migrated = writeEnvelope(key, legacyResult.data)
        if (migrated) removeStorageKey(legacy.key)
        return {
          data: legacyResult.data,
          status: migrated ? 'ready' : 'unavailable',
        }
      }
      return { data: fallback, status: 'malformed' }
    }
  }

  if (raw === null) return { data: fallback, status: 'ready' }

  const parsed = parseStoredValue(raw)
  if (parsed === null) {
    return { data: fallback, status: 'malformed' }
  }

  if (isRecord(parsed) && 'schemaVersion' in parsed) {
    if (
      parsed.schemaVersion !== STORAGE_SCHEMA_VERSION ||
      !('data' in parsed)
    ) {
      return { data: fallback, status: 'malformed' }
    }

    const result = validate(parsed.data)
    return result.status === 'ready'
      ? { data: result.data, status: 'ready' }
      : { data: result.data, status: 'malformed' }
  }

  const legacyResult = validate(parsed)
  if (legacyResult.status === 'malformed') {
    return { data: legacyResult.data, status: 'malformed' }
  }

  const migrated = writeEnvelope(key, legacyResult.data)
  return {
    data: legacyResult.data,
    status: migrated ? 'ready' : 'unavailable',
  }
}

export function writeVersionedStorage<T>(key: string, data: T): boolean {
  return writeEnvelope(key, data)
}

export function clearLocalDemoData(): boolean {
  const keys = [
    LOCAL_STORAGE_KEYS.location,
    LOCAL_STORAGE_KEYS.userListings,
    LOCAL_STORAGE_KEYS.rentalRequests,
    LEGACY_LOCATION_STORAGE_KEY,
  ]

  let cleared = true
  keys.forEach((key) => {
    if (!removeStorageKey(key)) cleared = false
  })
  return cleared
}
