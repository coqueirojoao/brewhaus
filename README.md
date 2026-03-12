# Brewhaus

A premium dark-mode specialty coffee shop built with React, TypeScript and Vite.

## Features

- Browse a curated catalog of 12 specialty coffee products
- Search by name, description or tags
- Filter by category: espresso, filter, cold, specialty, beans
- Paginated catalog with 6 items per page
- Save favorites with localStorage persistence
- Detailed product pages with origin, roast level, ratings and related products
- Fully responsive dark-mode design with grain overlay texture

## Tech Stack

- React 18 + TypeScript
- Vite
- React Router DOM v6
- Lucide React (icons)
- Pure CSS (no frameworks)
- Google Fonts: Playfair Display + DM Sans

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
  components/    # Reusable UI components (Navbar, ProductCard)
  pages/         # Route pages (Catalog, ProductDetail, Favorites)
  hooks/         # Custom hooks (useFavorites)
  data/          # Mock product data
  types/         # TypeScript interfaces
```

## Design

Dark premium theme with CSS custom properties featuring gold accents, cream text on deep brown/black backgrounds, and a subtle film grain overlay.
