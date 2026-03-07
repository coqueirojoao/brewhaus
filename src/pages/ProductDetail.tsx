import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Star, Heart, MapPin, Flame } from 'lucide-react'
import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import './ProductDetail.css'

interface ProductDetailProps {
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
}

export function ProductDetail({ isFavorite, onToggleFavorite }: ProductDetailProps) {
  const { id } = useParams<{ id: string }>()
  const product = products.find(p => p.id === id)

  if (!product) {
    return (
      <div className="detail-not-found container">
        <h2>Product not found</h2>
        <Link to="/" className="detail-back-link">
          <ArrowLeft size={18} />
          Back to catalog
        </Link>
      </div>
    )
  }

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  return (
    <div className="detail">
      <div className="container">
        <Link to="/" className="detail-back-link">
          <ArrowLeft size={18} />
          Back to catalog
        </Link>

        <div className="detail-main">
          <div className="detail-image-wrap">
            <img
              src={product.image}
              alt={product.name}
              className="detail-image"
            />
            {!product.inStock && (
              <span className="detail-sold-out">Sold Out</span>
            )}
          </div>

          <div className="detail-info">
            <span className="detail-category">{product.category}</span>
            <h1 className="detail-name">{product.name}</h1>

            <div className="detail-rating">
              <Star size={16} fill="currentColor" className="detail-star" />
              <span className="detail-rating-value">{product.rating}</span>
              <span className="detail-rating-count">
                ({product.reviewCount} reviews)
              </span>
            </div>

            <p className="detail-description">{product.description}</p>

            <div className="detail-meta">
              {product.origin && (
                <div className="detail-meta-item">
                  <MapPin size={16} />
                  <span className="detail-meta-label">Origin</span>
                  <span className="detail-meta-value">{product.origin}</span>
                </div>
              )}
              {product.roast && (
                <div className="detail-meta-item">
                  <Flame size={16} />
                  <span className="detail-meta-label">Roast</span>
                  <span className="detail-meta-value detail-roast">{product.roast}</span>
                </div>
              )}
            </div>

            <div className="detail-tags">
              {product.tags.map(tag => (
                <span key={tag} className="detail-tag">{tag}</span>
              ))}
            </div>

            <div className="detail-actions">
              <span className="detail-price">${product.price.toFixed(2)}</span>
              <button
                className={`detail-fav-btn ${isFavorite(product.id) ? 'detail-fav-btn--active' : ''}`}
                onClick={() => onToggleFavorite(product.id)}
              >
                <Heart
                  size={18}
                  fill={isFavorite(product.id) ? 'currentColor' : 'none'}
                />
                {isFavorite(product.id) ? 'Saved' : 'Save to Favorites'}
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="detail-related">
            <h2 className="detail-related-title">You might also like</h2>
            <div className="detail-related-grid">
              {related.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isFavorite={isFavorite(p.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
