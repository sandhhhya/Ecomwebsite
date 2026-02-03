'use client'

import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks'
import { setUser, logout, selectToken } from '@/lib/redux/slices/authSlice'

export default function AuthInitializer() {
  const dispatch = useAppDispatch()
  const token = useAppSelector(selectToken)

  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    if (storedToken && !token) {
      // Fetch user data if we have token but no user in state
      fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${storedToken}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.user) {
            dispatch(setUser({ user: data.user, token: storedToken }))
          } else {
            dispatch(logout())
          }
        })
        .catch(() => {
          dispatch(logout())
        })
    }
  }, [dispatch, token])

  return null
}

