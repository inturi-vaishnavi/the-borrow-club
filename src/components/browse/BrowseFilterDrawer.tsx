import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import type { BrowseFilterControlsProps } from './BrowseFilterControls'
import { BrowseFilterControls } from './BrowseFilterControls'

interface BrowseFilterDrawerProps
  extends Omit<BrowseFilterControlsProps, 'idPrefix'> {
  isOpen: boolean
  onClose: () => void
  triggerRef: RefObject<HTMLButtonElement | null>
}

export function BrowseFilterDrawer({
  isOpen,
  onClose,
  triggerRef,
  ...filterProps
}: BrowseFilterDrawerProps) {
  const drawerRef = useRef<HTMLElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const triggerElement = triggerRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !drawerRef.current) return

      const focusableElements = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), select:not([disabled]), input:not([disabled]), a[href]',
        ),
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement?.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement?.focus()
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

  return (
    <div className="fixed inset-0 z-[80] lg:hidden">
      <button
        type="button"
        aria-label="Close filters"
        onClick={onClose}
        className="absolute inset-0 size-full cursor-default bg-text/40"
      />
      <section
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="browse-filter-title"
        className="absolute inset-x-0 bottom-0 max-h-[90dvh] overflow-y-auto rounded-t-2xl bg-background px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 shadow-soft"
      >
        <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
          <div>
            <h2
              id="browse-filter-title"
              className="font-serif text-2xl text-primary"
            >
              Refine rentals
            </h2>
            <p className="mt-1 text-xs text-muted-text">
              Results update as you change filters.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center rounded-pill border border-border px-4 text-sm font-medium text-primary"
          >
            Close
          </button>
        </div>
        <BrowseFilterControls {...filterProps} idPrefix="mobile" />
        <button
          type="button"
          onClick={onClose}
          className="mt-5 min-h-12 w-full rounded-pill bg-primary px-5 text-sm font-semibold text-background hover:bg-primary-soft"
        >
          Apply filters
        </button>
      </section>
    </div>
  )
}
