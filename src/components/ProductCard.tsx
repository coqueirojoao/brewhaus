import { Link } from 'react-router-dom'
import { Heart, Star } from 'lucide-react'
import { Product } from '../types'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
}

export function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <div className="product-card">
      <div className="product-card-image-wrap">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="product-card-image"
            loading="lazy"
          />
        </Link>
        <button
          className={`product-card-fav ${isFavorite ? 'product-card-fav--active' : ''}`}
          onClick={() => onToggleFavorite(product.id)}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
        {!product.inStock && (
          <span className="product-card-badge">Sold Out</span>
        )}
      </div>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span className="product-card-category">{product.category}</span>
          <span className="product-card-rating">
            <Star size={13} fill="currentColor" />
            {product.rating}
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-card-title">
          {product.name}
        </Link>

        <p className="product-card-desc">{product.description}</p>

        <div className="product-card-footer">
          <span className="product-card-price">
            ${product.price.toFixed(2)}
          </span>
          <span className="product-card-reviews">
            {product.reviewCount} reviews
          </span>
        </div>
      </div>
    </div>
  )
}
