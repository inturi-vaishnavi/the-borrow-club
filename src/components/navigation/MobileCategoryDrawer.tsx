import { useEffect, useRef, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import type { LocationOption } from '../../hooks/useLocationPreference'
import { categories } from '../../data/categories'
import { cn } from '../../lib/cn'
import { CategoryIcon } from './CategoryIcon'
import { LocationSelector } from './LocationSelector'

interface MobileCategoryDrawerProps {
  isOpen: boolean
  onClose: () => void
  triggerRef: RefObject<HTMLButtonElement | null>
  selectedLocation: LocationOption
  onLocationChange: (location: LocationOption) => void
}

export function MobileCategoryDrawer({
  isOpen,
  onClose,
  triggerRef,
  selectedLocation,
  onLocationChange,
}: MobileCategoryDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const triggerElement = triggerRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !drawerRef.current) return

      const focusableElements =
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )

      if (focusableElements.length === 0) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      triggerElement?.focus()
    }
  }, [isOpen, onClose, triggerRef])

  if (!isOpen) return null

  return createPortal(
    <div id="mobile-navigation" className="fixed inset-0 z-[70] lg:hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-text/35"
        onClick={onClose}
      />
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-navigation-title"
        className="absolute right-0 top-0 h-dvh w-[calc(100vw-1rem)] max-w-sm overflow-y-auto bg-background shadow-soft"
      >
        <div className="flex h-20 items-center justify-between border-b border-border px-5">
          <div>
            <p
              id="mobile-navigation-title"
              className="font-serif text-lg font-semibold text-primary"
            >
              The Borrow Club
            </p>
            <p className="text-[0.65rem] uppercase tracking-[0.16em] text-muted-text">
              Borrow. Share. Belong.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close navigation drawer"
            onClick={onClose}
            className="inline-flex size-11 items-center justify-center rounded-pill border border-border text-primary hover:bg-primary/5"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="px-5 py-6">
          <div className="py-3">
            <LocationSelector
              value={selectedLocation}
              onChange={onLocationChange}
              compact
            />
          </div>

          <div className="mt-2 border-t border-border pt-4">
            <NavLink
              to="/"
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'block rounded-lg px-3 py-3 text-base font-semibold text-primary hover:bg-primary/5',
                  isActive && 'bg-powder-blue/35',
                )
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/browse"
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'block rounded-lg px-3 py-3 text-base font-semibold text-primary hover:bg-primary/5',
                  isActive && 'bg-powder-blue/35',
                )
              }
            >
              Browse
            </NavLink>
            <NavLink
              to="/list-item"
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'block rounded-lg px-3 py-3 text-base font-semibold text-primary hover:bg-primary/5',
                  isActive && 'bg-powder-blue/35',
                )
              }
            >
              List Your Item
            </NavLink>
          </div>

          <div className="mt-5 border-t border-border pt-5">
            <p className="px-3 text-xs font-semibold uppercase tracking-[0.18em] text-dusty-rose">
              Categories
            </p>
            <div className="mt-3 divide-y divide-border border-y border-border">
              {categories.map((category) => (
                <NavLink
                  key={category.slug}
                  to={`/categories/${category.slug}`}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex min-h-12 items-center gap-3 px-3 py-3 text-sm font-semibold text-primary hover:bg-primary/5',
                      isActive && 'bg-powder-blue/35',
                    )
                  }
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-powder-blue/55">
                    <CategoryIcon
                      iconName={category.iconName}
                      className="size-4"
                    />
                  </span>
                  {category.name}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <NavLink
              to="/login"
              onClick={onClose}
              className="inline-flex h-11 items-center justify-center rounded-pill border border-primary/25 px-5 text-sm font-medium text-text/70 hover:border-primary/50 hover:text-primary"
            >
              Login
            </NavLink>
            <NavLink
              to="/profile"
              onClick={onClose}
              className="inline-flex h-11 items-center justify-center rounded-pill border border-primary/25 px-5 text-sm font-medium text-text/70 hover:border-primary/50 hover:text-primary"
            >
              Profile
            </NavLink>
          </div>
        </nav>
      </div>
    </div>,
    document.body,
  )
}
