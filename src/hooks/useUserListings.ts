import { useSyncExternalStore } from 'react'
import {
  getUserListingsSnapshot,
  getUserListingsStorageStatus,
  subscribeToUserListings,
} from '../lib/userListings'
import type { LocalDataStatus } from '../types/localData'

export function useUserListings() {
  return useSyncExternalStore(
    subscribeToUserListings,
    getUserListingsSnapshot,
    () => [],
  )
}

export function useUserListingsStorageStatus(): LocalDataStatus {
  return useSyncExternalStore(
    subscribeToUserListings,
    getUserListingsStorageStatus,
    () => 'ready',
  )
}
