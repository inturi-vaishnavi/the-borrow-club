import { Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { BrowsePage } from './pages/BrowsePage'
import { CategoryPage } from './pages/CategoryPage'
import { HomePage } from './pages/HomePage'
import { ItemDetailsPage } from './pages/ItemDetailsPage'
import { ListItemPage } from './pages/ListItemPage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="browse" element={<BrowsePage />} />
        <Route path="item/:id" element={<ItemDetailsPage />} />
        <Route path="categories/:slug" element={<CategoryPage />} />
        <Route path="list-item" element={<ListItemPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
