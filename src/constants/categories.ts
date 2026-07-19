import type { ProductCategory } from '../types'

export type ProductFilterCategory = 'All' | ProductCategory | 'Favorites'

export const productCategories: ProductFilterCategory[] = [
  'All',
  'Tea',
  'Coffee',
  'Bakery',
  'Snacks',
  'Biscuits',
  'Cool Drinks',
  'Others',
  'Favorites',
]
