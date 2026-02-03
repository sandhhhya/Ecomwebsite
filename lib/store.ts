import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './redux/slices/cartSlice'
import authReducer from './redux/slices/authSlice'
import usersReducer from './redux/slices/usersSlice'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    users: usersReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

