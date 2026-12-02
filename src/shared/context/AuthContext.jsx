import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { api, clearToken, getToken, saveToken } from '../../services/api.js'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function bootstrap() {
      if (!getToken()) {
        setLoading(false)
        return
      }
      try {
        const data = await api.me()
        if (active) setUser(data.user)
      } catch {
        clearToken()
        if (active) setUser(null)
      } finally {
        if (active) setLoading(false)
      }
    }

    function handleUnauthorized() {
      clearToken()
      setUser(null)
    }

    bootstrap()
    window.addEventListener('nexomoto:unauthorized', handleUnauthorized)
    return () => {
      active = false
      window.removeEventListener('nexomoto:unauthorized', handleUnauthorized)
    }
  }, [])

  const login = useCallback(async (credentials) => {
    const data = await api.login(credentials)
    saveToken(data.token)
    setUser(data.user)
    return data.user
  }, [])

  const register = useCallback(async (payload) => {
    const data = await api.register(payload)
    saveToken(data.token)
    setUser(data.user)
    return data.user
  }, [])

  const logout = useCallback(() => {
    clearToken()
    setUser(null)
  }, [])

  const updateUser = useCallback((updatedUser) => {
    setUser(updatedUser)
  }, [])

  const value = useMemo(
    () => ({ user, loading, login, register, logout, updateUser }),
    [user, loading, login, register, logout, updateUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
