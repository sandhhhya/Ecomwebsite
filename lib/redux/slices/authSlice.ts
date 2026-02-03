import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface User {
  id: string
  name: string
  email: string
}

interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
}

const loadAuthFromStorage = (): { user: User | null; token: string | null } => {
  if (typeof window === 'undefined') return { user: null, token: null }
  
  try {
    const token = localStorage.getItem('token')
    if (token) {
      // Try to decode and get user info from token
      try {
        const decoded = JSON.parse(atob(token))
        return { token, user: { id: decoded.id, email: decoded.email, name: decoded.name || '' } }
      } catch {
        // If decoding fails, just return token and let AuthInitializer fetch user
        return { token, user: null }
      }
    }
  } catch {
    return { user: null, token: null }
  }
  
  return { user: null, token: null }
}

const { user, token } = loadAuthFromStorage()

const initialState: AuthState = {
  user,
  token,
  loading: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = action.payload.user
      state.token = action.payload.token
      state.loading = false
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', action.payload.token)
      }
    },
    logout: (state) => {
      state.user = null
      state.token = null
      
      // Clear localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token')
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    updateUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload
    },
  },
})

export const { setUser, logout, setLoading, updateUser } = authSlice.actions

// Selectors
export const selectUser = (state: { auth: AuthState }) => state.auth.user
export const selectToken = (state: { auth: AuthState }) => state.auth.token
export const selectAuthLoading = (state: { auth: AuthState }) => state.auth.loading
export const selectIsAuthenticated = (state: { auth: AuthState }) => !!state.auth.user

export default authSlice.reducer

