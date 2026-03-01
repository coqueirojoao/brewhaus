export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: 'espresso' | 'filter' | 'cold' | 'specialty' | 'beans'
  image: string
  tags: string[]
  origin?: string
  roast?: 'light' | 'medium' | 'dark'
  rating: number
  reviewCount: number
  inStock: boolean
}

export type Category = Product['category']
