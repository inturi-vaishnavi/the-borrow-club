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
    title: 'Find',
    description: 'Discover items you need near you.',
    icon: Search,
  },
  {
    number: '2',
    title: 'Borrow',
    description: 'Agree on rental terms with the owner.',
    icon: CalendarDays,
  },
  {
    number: '3',
    title: 'Return',
    description: 'Give it back on time and keep the community going.',
    icon: PackageOpen,
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="border-b border-forest/10"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <h2
          id="how-heading"
          className="font-serif text-3xl text-forest sm:text-4xl"
        >
          How it works
        </h2>

        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {steps.map(({ number, title, description, icon: Icon }) => (
            <div
              key={number}
              className="flex items-start gap-4 rounded-card border border-forest/10 bg-cream-strong/45 p-5"
            >
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-sage-soft text-forest">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-forest">
                  {number}. {title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-forest/65">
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
