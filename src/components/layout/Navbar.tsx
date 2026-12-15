import { useState } from 'react'
import { MapPin, Menu, X } from 'lucide-react'
import { cn } from '../../lib/cn'

const navLinks = [
  { label: 'Explore', href: '#explore' },
  { label: 'Categories', href: '#categories' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'List & earn', href: '#list-an-item' },
] as const

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/95 backdrop-blur">
      <a
        href="#main-content"
        className="sr-only z-[60] bg-forest px-4 py-3 text-cream focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          aria-label="The Borrow Club, home"
          className="flex items-center gap-3"
        >
          <span className="font-serif text-lg font-semibold tracking-tight text-forest sm:text-xl">
            The Borrow Club
          </span>
          <span className="hidden border-l border-forest/20 pl-3 text-xs uppercase tracking-[0.18em] text-forest/65 lg:inline">
            Borrow. Share. Belong.
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-forest/75 transition-colors hover:text-forest"
            >
              {link.label}
            </a>
          ))}
          <span
            aria-disabled="true"
            className="inline-flex h-10 items-center rounded-pill border border-forest/25 px-5 text-sm font-medium text-forest/70"
          >
            Sign in
          </span>
        </nav>

        <span
          aria-label="Marketplace location: Hyderabad"
          className="hidden items-center gap-1.5 text-sm font-medium text-forest/65 md:flex lg:hidden"
        >
          <MapPin aria-hidden="true" className="size-4" />
          Hyderabad
        </span>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex size-11 items-center justify-center rounded-pill border border-forest/15 text-forest lg:hidden"
        >
          {isMenuOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={cn(
          'border-t border-forest/10 bg-cream px-5 py-5 lg:hidden',
          isMenuOpen ? 'block' : 'hidden',
        )}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          <span
            aria-label="Marketplace location: Hyderabad"
            className="flex items-center gap-2 px-3 py-3 text-sm font-medium text-forest/65"
          >
            <MapPin aria-hidden="true" className="size-4" />
            Hyderabad
          </span>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-base font-medium text-forest hover:bg-forest/5"
            >
              {link.label}
            </a>
          ))}
          <span
            aria-disabled="true"
            className="mt-3 inline-flex h-11 items-center justify-center rounded-pill border border-forest/25 px-5 text-sm font-medium text-forest/70"
          >
            Sign in
          </span>
        </nav>
      </div>
    </header>
  )
}
