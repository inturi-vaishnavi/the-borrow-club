import { AppShell } from './components/layout/AppShell'
import { CategorySection } from './components/home/CategorySection'
import { FeaturedRentals } from './components/home/FeaturedRentals'
import { HomeHero } from './components/home/HomeHero'
import { HowItWorks } from './components/home/HowItWorks'
import { ListItemBanner } from './components/home/ListItemBanner'

function App() {
  return (
    <AppShell>
      <HomeHero />
      <CategorySection />
      <FeaturedRentals />
      <HowItWorks />
      <ListItemBanner />
    </AppShell>
  )
}

export default App
