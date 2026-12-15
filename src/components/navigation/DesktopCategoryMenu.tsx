import { useEffect, useRef, type RefObject } from 'react'
import { NavLink } from 'react-router-dom'
import { categories } from '../../data/categories'
import { cn } from '../../lib/cn'
import { CategoryIcon } from './CategoryIcon'

interface DesktopCategoryMenuProps {
  isOpen: boolean
  onClose: () => void
  triggerRef: RefObject<HTMLButtonElement | null>
}

export function DesktopCategoryMenu({
  isOpen,
  onClose,
  triggerRef,
}: DesktopCategoryMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node

      if (
        !menuRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        onClose()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, triggerRef])

  if (!isOpen) return null

  return (
    <div
      ref={menuRef}
      id="desktop-category-menu"
      aria-label="Browse categories"
      className="fixed left-1/2 top-20 z-[55] max-h-[calc(100vh-6rem)] w-[calc(100vw-2rem)] max-w-4xl -translate-x-1/2 overflow-y-auto rounded-b-[1.5rem] border border-t-0 border-border bg-background shadow-soft"
    >
      <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <section
            key={category.slug}
            aria-labelledby={`category-${category.slug}`}
          >
            <NavLink
              id={`category-${category.slug}`}
              to={`/categories/${category.slug}`}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-primary hover:bg-primary/5',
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
              <span>{category.name}</span>
            </NavLink>
          </section>
        ))}
      </div>
    </div>
  )
}
