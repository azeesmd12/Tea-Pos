import type { CartItem } from './cart'

export type PaymentMethod = 'cash' | 'upi' | 'card'

export interface Bill {
  id: string
  billNumber: string
  items: CartItem[]
  subtotal: number
  tax: number
  discount: number
  grandTotal: number
  paymentMethod: PaymentMethod
  createdAt: string
}
