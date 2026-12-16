import { useSyncExternalStore } from 'react'
import {
  getRentalRequestsSnapshot,
  subscribeToRequests,
} from '../lib/rentalRequests'

export function useRentalRequests() {
  return useSyncExternalStore(
    subscribeToRequests,
    getRentalRequestsSnapshot,
    () => [],
  )
}
