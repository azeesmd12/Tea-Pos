export type ProductCategory = 'Tea' | 'Coffee' | 'Bakery' | 'Snacks' | 'Biscuits' | 'Cool Drinks' | 'Others'

export interface Product {
  id: string
  name: string
  price: number
  category: ProductCategory
  image: string
  description: string
  favorite: boolean
  available: boolean
  displayOrder: number
  createdAt: string
  updatedAt: string
}
