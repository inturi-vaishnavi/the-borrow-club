import { CategorySection } from '../components/home/CategorySection'
import { HomeHero } from '../components/home/HomeHero'
import { HowItWorks } from '../components/home/HowItWorks'
import { ListItemBanner } from '../components/home/ListItemBanner'

export function HomePage() {
  return (
    <>
      <HomeHero />
      <CategorySection />
      <HowItWorks />
      <ListItemBanner />
    </>
  )
}
