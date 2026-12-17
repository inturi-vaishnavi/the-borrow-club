import { resetLocationPreference } from '../hooks/useLocationPreference'
import { resetRentalRequests } from './rentalRequests'
import { resetUserListings } from './userListings'
import { clearLocalDemoData } from './storage'

export function resetLocalDemoData(): boolean {
  if (!clearLocalDemoData()) return false

  resetLocationPreference()
  resetRentalRequests()
  resetUserListings()
  return true
}
