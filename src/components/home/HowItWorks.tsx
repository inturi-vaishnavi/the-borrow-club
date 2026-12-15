import { CalendarDays, PackageOpen, Search } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface HowItWorksStep {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

const steps: HowItWorksStep[] = [
  {
    number: '1',
    title: 'Find an item',
    description: 'Browse useful items from people near you.',
    icon: Search,
  },
  {
    number: '2',
    title: 'Request to rent it',
    description:
      'Send a request with your dates. The owner must approve it before it becomes a booking.',
    icon: CalendarDays,
  },
  {
    number: '3',
    title: 'Borrow and return it',
    description: 'After approval, borrow the item and return it on time.',
    icon: PackageOpen,
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <h2
          id="how-heading"
          className="font-serif text-3xl text-primary sm:text-4xl"
        >
          How it works
        </h2>

        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {steps.map(({ number, title, description, icon: Icon }) => (
            <div
              key={number}
              className="flex items-start gap-4 border-y border-border py-5"
            >
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-powder-blue/55 text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-primary">
                  {number}. {title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-text">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
