interface PlaceholderPageProps {
  title: string
  description: string
  eyebrow?: string
}

export function PlaceholderPage({
  title,
  description,
  eyebrow = 'The Borrow Club',
}: PlaceholderPageProps) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-warm">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-forest sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 text-base leading-7 text-forest/70">{description}</p>
      </div>
    </section>
  )
}
