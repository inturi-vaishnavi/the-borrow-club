import { useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useLocationPreference } from '../../hooks/useLocationPreference'
import { cn } from '../../lib/cn'
import { DesktopCategoryMenu } from '../navigation/DesktopCategoryMenu'
import { LocationSelector } from '../navigation/LocationSelector'
import { MobileCategoryDrawer } from '../navigation/MobileCategoryDrawer'

const navLinks = [
  { label: 'List Your Item', to: '/list-item' },
] as const

export function Navbar() {
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [selectedLocation, setSelectedLocation] = useLocationPreference()
  const categoryTriggerRef = useRef<HTMLButtonElement>(null)
  const mobileTriggerRef = useRef<HTMLButtonElement>(null)

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
      <a
        href="#main-content"
        className="sr-only z-[60] bg-primary px-4 py-3 text-background focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          to="/"
          onClick={() => setIsCategoryMenuOpen(false)}
          aria-label="The Borrow Club, home"
          className="flex items-center gap-3"
        >
          <span className="font-serif text-lg font-semibold tracking-tight text-primary sm:text-xl">
            The Borrow Club
          </span>
          <span className="hidden border-l border-border pl-3 text-xs uppercase tracking-[0.18em] text-muted-text lg:inline">
            Borrow. Share. Belong.
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          <NavLink
            to="/browse"
            onClick={() => setIsCategoryMenuOpen(false)}
            className={({ isActive }) =>
              cn(
                'text-sm font-medium transition-colors hover:text-primary',
                isActive ? 'text-primary' : 'text-text/75',
              )
            }
          >
            Browse
          </NavLink>

          <div
            className="relative"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsCategoryMenuOpen(false)
              }
            }}
          >
            <button
              ref={categoryTriggerRef}
              type="button"
              aria-expanded={isCategoryMenuOpen}
              aria-controls="desktop-category-menu"
              aria-haspopup="true"
              onClick={() =>
                setIsCategoryMenuOpen((isOpen) => !isOpen)
              }
              className="inline-flex h-10 items-center gap-1 text-sm font-medium text-text/75 transition-colors hover:text-primary"
            >
              Categories
              <span
                aria-hidden="true"
                className={cn(
                  'text-xs transition-transform',
                  isCategoryMenuOpen && 'rotate-180',
                )}
              >
                ↓
              </span>
            </button>
            <DesktopCategoryMenu
              isOpen={isCategoryMenuOpen}
              onClose={() => setIsCategoryMenuOpen(false)}
              triggerRef={categoryTriggerRef}
            />
          </div>

          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setIsCategoryMenuOpen(false)}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition-colors hover:text-primary',
                  isActive ? 'text-primary' : 'text-text/75',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <LocationSelector
            value={selectedLocation}
            onChange={setSelectedLocation}
          />
          <NavLink
            to="/login"
            className="inline-flex h-10 items-center rounded-pill border border-primary/25 px-5 text-sm font-medium text-text/70 hover:border-primary/50 hover:text-primary"
          >
            Login
          </NavLink>
          <NavLink
            to="/profile"
            className="text-sm font-medium text-text/70 hover:text-primary"
          >
            Profile
          </NavLink>
        </nav>

        <div className="hidden md:flex lg:hidden">
          <LocationSelector
            value={selectedLocation}
            onChange={setSelectedLocation}
          />
        </div>

        <button
          ref={mobileTriggerRef}
          type="button"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-haspopup="dialog"
          aria-label={
            isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          className="inline-flex size-11 items-center justify-center rounded-pill border border-border text-primary lg:hidden"
        >
          {isMobileMenuOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      <MobileCategoryDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        triggerRef={mobileTriggerRef}
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
      />
    </header>
  )
}
