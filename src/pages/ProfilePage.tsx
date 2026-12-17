import { useState, type FormEvent } from 'react'
import { Pencil, UserRound } from 'lucide-react'
import { BookingManagementSection } from '../components/booking/BookingManagementSection'
import { DashboardSummarySection } from '../components/dashboard/DashboardSummarySection'
import { MyListingsSection } from '../components/listings/MyListingsSection'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DEMO_PROFILE } from '../data/demoProfile'
import { resetLocalDemoData } from '../lib/localData'

interface DemoProfile {
  name: string
  email: string
  location: string
}

const initialProfile: DemoProfile = {
  ...DEMO_PROFILE,
}

export function ProfilePage() {
  const [profile, setProfile] = useState(initialProfile)
  const [draft, setDraft] = useState(initialProfile)
  const [isEditing, setIsEditing] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setProfile(draft)
    setIsEditing(false)
    setStatusMessage(
      'Demo profile updated locally. No account data was saved.',
    )
  }

  const cancelEditing = () => {
    setDraft(profile)
    setIsEditing(false)
    setStatusMessage('')
  }

  const handleReset = () => {
    const confirmed = window.confirm(
      'Reset this browser’s local demo listings, rental requests and location preference? This cannot be undone.',
    )
    if (!confirmed) return

    setStatusMessage(
      resetLocalDemoData()
        ? 'Local demo data reset. Listings, rental requests and location preference were cleared from this browser.'
        : 'Local demo data could not be reset because browser storage was unavailable.',
    )
  }

  const initials = profile.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
      <div className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-dusty-rose">
          Illustrative demo profile
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-primary sm:text-5xl">
          Profile
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-text">
          This profile uses clearly labelled demo data. It is not an
          authenticated account, and any rental activity shown is simulated
          browser-local data rather than a real booking or server record.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <Card className="p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex size-16 items-center justify-center rounded-full bg-powder-blue text-xl font-semibold text-primary">
              {initials}
            </span>
            <div>
              <h2 className="font-serif text-2xl text-primary">{profile.name}</h2>
              <p className="mt-1 text-sm text-muted-text">{profile.email}</p>
            </div>
          </div>

          <dl className="mt-6 space-y-4 border-t border-border pt-6 text-sm">
            <div>
              <dt className="text-muted-text">Location</dt>
              <dd className="mt-1 font-medium text-primary">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-muted-text">Account model</dt>
              <dd className="mt-1 font-medium text-primary">
                One account can borrow and lend
              </dd>
            </div>
          </dl>

          {!isEditing && (
            <Button
              variant="outline"
              size="sm"
              className="mt-6"
              onClick={() => {
                setDraft(profile)
                setIsEditing(true)
              }}
            >
              <Pencil aria-hidden="true" className="mr-2 size-4" />
              Edit demo profile
            </Button>
          )}
        </Card>

        <div className="space-y-6">
          {isEditing && (
            <Card className="p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-primary">
                Edit demo profile
              </h2>
              <form className="mt-6" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="profile-name" className="text-sm font-semibold text-primary">
                    Name
                  </label>
                  <input
                    id="profile-name"
                    value={draft.name}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    className="mt-2 h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-text outline-none focus:border-primary"
                  />
                </div>
                <div className="mt-5">
                  <label htmlFor="profile-email" className="text-sm font-semibold text-primary">
                    Email
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    value={draft.email}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    className="mt-2 h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-text outline-none focus:border-primary"
                  />
                </div>
                <div className="mt-5">
                  <label
                    htmlFor="profile-location"
                    className="text-sm font-semibold text-primary"
                  >
                    Location
                  </label>
                  <select
                    id="profile-location"
                    value={draft.location}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        location: event.target.value,
                      }))
                    }
                    className="mt-2 h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-text outline-none focus:border-primary"
                  >
                    <option>Gachibowli</option>
                    <option>Kondapur</option>
                    <option>Miyapur</option>
                    <option>Kukatpally</option>
                    <option>Banjara Hills</option>
                  </select>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button type="submit" size="sm">
                    Save demo changes
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={cancelEditing}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}

          <DashboardSummarySection />

          <BookingManagementSection />

          <MyListingsSection />

          <Card className="p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-primary">Account Settings</h2>
            <p className="mt-3 text-sm leading-6 text-muted-text">
              Account settings are not connected. This demo does not change real
              account information.
            </p>
            <div className="mt-5 border-t border-border pt-5">
              <h3 className="font-serif text-lg text-primary">
                Reset local demo data
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-text">
                Removes this browser’s demo listings, rental requests and
                location preference. It does not affect any real account or
                server data.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4 border-dusty-rose/50 text-dusty-rose hover:bg-dusty-rose/5"
                onClick={handleReset}
              >
                Reset local demo data
              </Button>
            </div>
          </Card>

          <p aria-live="polite" className="min-h-6 text-sm text-muted-text">
            {statusMessage}
          </p>
        </div>
      </div>

      <span className="mt-8 inline-flex items-center gap-2 text-sm text-muted-text">
        <UserRound aria-hidden="true" className="size-4" />
        Illustrative frontend profile only
      </span>
    </section>
  )
}
