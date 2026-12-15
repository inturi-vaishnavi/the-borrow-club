import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'Browse', to: '/browse' },
  { label: 'Categories', to: '/categories/photography-electronics' },
  { label: 'List Your Item', to: '/list-item' },
] as const

export function Footer() {
  return (
    <footer className="border-t border-border bg-warm-linen/55">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end lg:px-10">
        <div>
          <p className="font-serif text-xl font-semibold text-primary">
            The Borrow Club
          </p>
          <p className="mt-2 text-sm text-muted-text">
            Borrow. Share. Belong.
          </p>
          <p className="mt-5 max-w-md text-sm leading-6 text-muted-text">
            A community-powered peer-to-peer rental marketplace for everyday
            items across Hyderabad.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm font-medium text-text/70 hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-5 text-xs text-muted-text sm:px-8 lg:px-10">
          © 2026 The Borrow Club
        </div>
      </div>
    </footer>
  )
}
