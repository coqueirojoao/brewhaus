import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Coffee, Heart, Menu, X } from 'lucide-react'
import './Navbar.css'

interface NavbarProps {
  favoriteCount: number
}

export function Navbar({ favoriteCount }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-logo">
          <Coffee className="navbar-logo-icon" />
          <span className="navbar-logo-text">Brewhaus</span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'navbar-links--open' : ''}`}>
          <Link
            to="/"
            className={`navbar-link ${isActive('/') ? 'navbar-link--active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Catalog
          </Link>
          <Link
            to="/favorites"
            className={`navbar-link ${isActive('/favorites') ? 'navbar-link--active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            <Heart size={16} />
            Favorites
            {favoriteCount > 0 && (
              <span className="navbar-badge">{favoriteCount}</span>
            )}
          </Link>
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  )
}
