import { Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { BrowsePage } from './pages/BrowsePage'
import { CategoryPage } from './pages/CategoryPage'
import { HomePage } from './pages/HomePage'
import { ItemDetailsPage } from './pages/ItemDetailsPage'
import { ListItemPage } from './pages/ListItemPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProfilePage } from './pages/ProfilePage'

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="browse" element={<BrowsePage />} />
        <Route path="item/:id" element={<ItemDetailsPage />} />
        <Route path="categories/:slug" element={<CategoryPage />} />
        <Route path="list-item" element={<ListItemPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
