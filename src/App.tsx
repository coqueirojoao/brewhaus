import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Catalog } from './pages/Catalog'
import { ProductDetail } from './pages/ProductDetail'
import { Favorites } from './pages/Favorites'
import { useFavorites } from './hooks/useFavorites'

export default function App() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites()

  return (
    <BrowserRouter>
      <Navbar favoriteCount={favorites.length} />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Catalog
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetail
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
