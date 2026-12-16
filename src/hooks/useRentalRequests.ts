import { useSyncExternalStore } from 'react'
import {
  getRentalRequestsSnapshot,
  getRentalRequestsStorageStatus,
  subscribeToRequests,
} from '../lib/rentalRequests'
import type { LocalDataStatus } from '../types/localData'

export function useRentalRequests() {
  return useSyncExternalStore(
    subscribeToRequests,
    getRentalRequestsSnapshot,
    () => [],
  )
}

export function useRentalRequestsStorageStatus(): LocalDataStatus {
  return useSyncExternalStore(
    subscribeToRequests,
    getRentalRequestsStorageStatus,
    () => 'ready',
  )
}
