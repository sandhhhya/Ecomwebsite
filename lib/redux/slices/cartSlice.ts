import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  category: string
  quantity: number
  size?: string
  color: string
  cartId?: string
}

interface CartState {
  items: CartItem[]
}

function getCartId(item: { id: string; size?: string }): string {
  return `${item.id}-${item.size || 'no-size'}`
}

const loadCartFromStorage = (): CartItem[] => {
  if (typeof window === 'undefined') return []
  try {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      const parsedItems = JSON.parse(savedCart) as CartItem[]
      return parsedItems.map((item) => ({
        ...item,
        cartId: item.cartId || getCartId(item),
      }))
    }
  } catch {
    return []
  }
  return []
}

const initialState: CartState = {
  items: loadCartFromStorage(),
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Omit<CartItem, 'quantity' | 'cartId'>>) => {
      const cartId = getCartId(action.payload)
      const existingItem = state.items.find((i) => i.cartId === cartId)
      
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ ...action.payload, quantity: 1, cartId })
      }
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('cart', JSON.stringify(state.items))
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.cartId !== action.payload)
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('cart', JSON.stringify(state.items))
      }
    },
    updateQuantity: (state, action: PayloadAction<{ cartId: string; quantity: number }>) => {
      const { cartId, quantity } = action.payload
      
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.cartId !== cartId)
      } else {
        const item = state.items.find((i) => i.cartId === cartId)
        if (item) {
          item.quantity = quantity
        }
      }
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('cart', JSON.stringify(state.items))
      }
    },
    clearCart: (state) => {
      state.items = []
      
      // Clear localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('cart')
      }
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items
export const selectCartTotalPrice = (state: { cart: CartState }) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0)
export const selectCartTotalItems = (state: { cart: CartState }) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0)

export default cartSlice.reducer

