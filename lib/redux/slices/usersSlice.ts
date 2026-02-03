import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'

export interface UserData {
  id: string
  name: string
  email: string
  createdAt?: string
}

interface UsersState {
  users: UserData[]
  loading: boolean
  error: string | null
  searchTerm: string
  currentPage: number
  itemsPerPage: number
  totalPages: number
}

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
  searchTerm: '',
  currentPage: 1,
  itemsPerPage: 10,
  totalPages: 0,
}

// Async thunk to fetch users from localStorage (simulated backend)
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      if (typeof window === 'undefined') {
        return [] as UserData[]
      }

      const storedUsersRaw = localStorage.getItem('users')
      const storedUsers: Array<{ id: string; name: string; email: string; password?: string; createdAt?: string }> =
        storedUsersRaw ? JSON.parse(storedUsersRaw) : []

      const users: UserData[] = storedUsers.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        createdAt: u.createdAt || new Date().toISOString(),
      }))

      return users
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to load users')
    }
  }
)

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload
      state.currentPage = 1 // Reset to first page on search
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
    setItemsPerPage: (state, action: PayloadAction<number>) => {
      state.itemsPerPage = action.payload
      state.currentPage = 1
    },
    addUser: (state, action: PayloadAction<UserData>) => {
      state.users.push(action.payload)
    },
    updateUser: (state, action: PayloadAction<UserData>) => {
      const index = state.users.findIndex((u) => u.id === action.payload.id)
      if (index !== -1) {
        state.users[index] = action.payload
      }
    },
    deleteUser: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter((u) => u.id !== action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users = action.payload
        // Calculate total pages
        const filteredUsers = getFilteredUsers(state.users, state.searchTerm)
        state.totalPages = Math.ceil(filteredUsers.length / state.itemsPerPage)
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

// Helper function to filter users
function getFilteredUsers(users: UserData[], searchTerm: string): UserData[] {
  if (!searchTerm) return users
  const term = searchTerm.toLowerCase()
  return users.filter(
    (user) =>
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term)
  )
}

export const { setSearchTerm, setCurrentPage, setItemsPerPage, addUser, updateUser, deleteUser } =
  usersSlice.actions

// Selectors
export const selectAllUsers = (state: { users: UsersState }) => state.users.users
export const selectFilteredUsers = (state: { users: UsersState }) => {
  const { users, searchTerm } = state.users
  return getFilteredUsers(users, searchTerm)
}
export const selectPaginatedUsers = (state: { users: UsersState }) => {
  const { currentPage, itemsPerPage } = state.users
  const filtered = selectFilteredUsers(state)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  return filtered.slice(startIndex, endIndex)
}
export const selectUsersLoading = (state: { users: UsersState }) => state.users.loading
export const selectUsersError = (state: { users: UsersState }) => state.users.error
export const selectSearchTerm = (state: { users: UsersState }) => state.users.searchTerm
export const selectCurrentPage = (state: { users: UsersState }) => state.users.currentPage
export const selectItemsPerPage = (state: { users: UsersState }) => state.users.itemsPerPage
export const selectTotalPages = (state: { users: UsersState }) => {
  const { users, searchTerm, itemsPerPage } = state.users
  const filtered = getFilteredUsers(users, searchTerm)
  return Math.ceil(filtered.length / itemsPerPage)
}

export default usersSlice.reducer

