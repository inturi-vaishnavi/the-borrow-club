import { useEffect, useRef, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { MapPin, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { categories } from '../../data/categories'
import { cn } from '../../lib/cn'
import { CategoryIcon } from './CategoryIcon'

interface MobileCategoryDrawerProps {
  isOpen: boolean
  onClose: () => void
  triggerRef: RefObject<HTMLButtonElement | null>
}

export function MobileCategoryDrawer({
  isOpen,
  onClose,
  triggerRef,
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
        className="absolute inset-0 bg-ink/35"
        onClick={onClose}
      />
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-navigation-title"
        className="absolute right-0 top-0 h-dvh w-[calc(100vw-1rem)] max-w-sm overflow-y-auto bg-cream shadow-soft"
      >
        <div className="flex h-20 items-center justify-between border-b border-forest/10 px-5">
          <div>
            <p
              id="mobile-navigation-title"
              className="font-serif text-lg font-semibold text-forest"
            >
              The Borrow Club
            </p>
            <p className="text-[0.65rem] uppercase tracking-[0.16em] text-forest/60">
              Borrow. Share. Belong.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close navigation drawer"
            onClick={onClose}
            className="inline-flex size-11 items-center justify-center rounded-pill border border-forest/15 text-forest hover:bg-forest/5"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="px-5 py-6">
          <span
            aria-label="Marketplace location: Hyderabad"
            className="flex items-center gap-2 py-3 text-sm font-medium text-forest/65"
          >
            <MapPin aria-hidden="true" className="size-4" />
            Hyderabad
          </span>

          <div className="mt-2 border-t border-forest/10 pt-4">
            <NavLink
              to="/browse"
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'block rounded-lg px-3 py-3 text-base font-semibold text-forest hover:bg-forest/5',
                  isActive && 'bg-forest/5',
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
                  'block rounded-lg px-3 py-3 text-base font-semibold text-forest hover:bg-forest/5',
                  isActive && 'bg-forest/5',
                )
              }
            >
              List Your Item
            </NavLink>
          </div>

          <div className="mt-5 border-t border-forest/10 pt-5">
            <p className="px-3 text-xs font-semibold uppercase tracking-[0.18em] text-warm">
              Categories
            </p>
            <div className="mt-3 divide-y divide-forest/10 border-y border-forest/10">
              {categories.map((category) => (
                <NavLink
                  key={category.slug}
                  to={`/categories/${category.slug}`}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex min-h-12 items-center gap-3 px-3 py-3 text-sm font-semibold text-forest hover:bg-forest/5',
                      isActive && 'bg-forest/5',
                    )
                  }
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-sage-soft/70">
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

          <span
            aria-disabled="true"
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-pill border border-forest/25 px-5 text-sm font-medium text-forest/70"
          >
            Login / Profile
          </span>
        </nav>
      </div>
    </div>,
    document.body,
  )
}
