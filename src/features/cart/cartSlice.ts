import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import type { CartItem, Product } from '../../types'

interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find((item) => item.product.id === action.payload.id)

      if (existingItem) {
        existingItem.quantity += 1
        return
      }

      state.items.push({ product: action.payload, quantity: 1 })
    },
    increaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find((cartItem) => cartItem.product.id === action.payload)
      if (item) item.quantity += 1
    },
    decreaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find((cartItem) => cartItem.product.id === action.payload)
      if (!item) return

      if (item.quantity === 1) {
        state.items = state.items.filter((cartItem) => cartItem.product.id !== action.payload)
        return
      }

      item.quantity -= 1
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.product.id !== action.payload)
    },
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addToCart, clearCart, decreaseQuantity, increaseQuantity, removeItem } = cartSlice.actions

export const cartItems = (state: RootState) => state.cart.items
export const totalQuantity = (state: RootState) => state.cart.items.reduce((total, item) => total + item.quantity, 0)
export const grandTotal = (state: RootState) => state.cart.items.reduce((total, item) => total + item.product.price * item.quantity, 0)

export const selectCartItems = cartItems
export const selectTotalQuantity = totalQuantity
export const selectGrandTotal = grandTotal

export default cartSlice.reducer
