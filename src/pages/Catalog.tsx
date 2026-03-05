import { useState } from 'react'
import { Search } from 'lucide-react'
import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { Category } from '../types'
import './Catalog.css'

const categories: { value: Category | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'espresso', label: 'Espresso' },
  { value: 'filter', label: 'Filter' },
  { value: 'cold', label: 'Cold' },
  { value: 'specialty', label: 'Specialty' },
  { value: 'beans', label: 'Beans' },
]

interface CatalogProps {
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
}

export function Catalog({ isFavorite, onToggleFavorite }: CatalogProps) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all')

  const filtered = products.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory
    const query = search.toLowerCase()
    const matchesSearch =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.tags.some(t => t.toLowerCase().includes(query))
    return matchesCategory && matchesSearch
  })

  return (
    <div className="catalog">
      <section className="catalog-hero">
        <div className="container">
          <h1 className="catalog-hero-title">
            Discover <span className="catalog-hero-accent">Exceptional</span> Coffee
          </h1>
          <p className="catalog-hero-subtitle">
            Curated specialty brews from the world's finest origins
          </p>
        </div>
      </section>

      <section className="container catalog-content">
        <div className="catalog-toolbar">
          <div className="catalog-search">
            <Search size={18} className="catalog-search-icon" />
            <input
              type="text"
              placeholder="Search by name, description or tags..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="catalog-search-input"
            />
          </div>

          <div className="catalog-filters">
            {categories.map(cat => (
              <button
                key={cat.value}
                className={`catalog-filter ${activeCategory === cat.value ? 'catalog-filter--active' : ''}`}
                onClick={() => setActiveCategory(cat.value)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="catalog-empty">
            <p>No coffees found matching your search.</p>
          </div>
        ) : (
          <div className="catalog-grid">
            {filtered.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={isFavorite(product.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
