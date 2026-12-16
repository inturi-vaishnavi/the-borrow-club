import { useSyncExternalStore } from 'react'
import {
  getUserListingsSnapshot,
  subscribeToUserListings,
} from '../lib/userListings'

export function useUserListings() {
  return useSyncExternalStore(
    subscribeToUserListings,
    getUserListingsSnapshot,
    () => [],
  )
}
