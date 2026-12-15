import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'Browse', to: '/browse' },
  { label: 'Categories', to: '/categories/photography-electronics' },
  { label: 'List Your Item', to: '/list-item' },
] as const

export function Footer() {
  return (
    <footer className="border-t border-forest/10 bg-cream-strong/55">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end lg:px-10">
        <div>
          <p className="font-serif text-xl font-semibold text-forest">
            The Borrow Club
          </p>
          <p className="mt-2 text-sm text-forest/65">
            Borrow. Share. Belong.
          </p>
          <p className="mt-5 max-w-md text-sm leading-6 text-forest/65">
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
                  className="text-sm font-medium text-forest/70 hover:text-forest"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-forest/10">
        <div className="mx-auto max-w-7xl px-5 py-5 text-xs text-forest/55 sm:px-8 lg:px-10">
          © 2026 The Borrow Club
        </div>
      </div>
    </footer>
  )
}
