import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import './Favorites.css'

interface FavoritesProps {
  favorites: string[]
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
}

export function Favorites({ favorites, isFavorite, onToggleFavorite }: FavoritesProps) {
  const favoriteProducts = products.filter(p => favorites.includes(p.id))

  return (
    <div className="favorites">
      <div className="container">
        <div className="favorites-header">
          <h1 className="favorites-title">Your Favorites</h1>
          <p className="favorites-subtitle">
            {favoriteProducts.length > 0
              ? `${favoriteProducts.length} saved item${favoriteProducts.length !== 1 ? 's' : ''}`
              : 'No favorites yet'}
          </p>
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="favorites-empty">
            <Heart size={48} className="favorites-empty-icon" />
            <h2 className="favorites-empty-title">No favorites yet</h2>
            <p className="favorites-empty-text">
              Start exploring our catalog and save the coffees you love.
            </p>
            <Link to="/" className="favorites-browse-btn">
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="favorites-grid">
            {favoriteProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={isFavorite(product.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
