import { useState, useMemo } from 'react'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { Category } from '../types'
import './Catalog.css'

const ITEMS_PER_PAGE = 6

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
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory
      const query = search.toLowerCase()
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some(t => t.toLowerCase().includes(query))
      return matchesCategory && matchesSearch
    })
  }, [search, activeCategory])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const currentPage = Math.min(page, totalPages || 1)
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleCategoryChange = (cat: Category | 'all') => {
    setActiveCategory(cat)
    setPage(1)
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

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
              onChange={e => handleSearchChange(e.target.value)}
              className="catalog-search-input"
            />
          </div>

          <div className="catalog-filters">
            {categories.map(cat => (
              <button
                key={cat.value}
                className={`catalog-filter ${activeCategory === cat.value ? 'catalog-filter--active' : ''}`}
                onClick={() => handleCategoryChange(cat.value)}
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
          <>
            <div className="catalog-grid">
              {paginated.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorite={isFavorite(product.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="catalog-pagination">
                <button
                  className="catalog-page-btn"
                  onClick={() => setPage(p => p - 1)}
                  disabled={currentPage <= 1}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16} />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button
                    key={n}
                    className={`catalog-page-btn ${n === currentPage ? 'catalog-page-btn--active' : ''}`}
                    onClick={() => setPage(n)}
                  >
                    {n}
                  </button>
                ))}

                <button
                  className="catalog-page-btn"
                  onClick={() => setPage(p => p + 1)}
                  disabled={currentPage >= totalPages}
                  aria-label="Next page"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  )
}
