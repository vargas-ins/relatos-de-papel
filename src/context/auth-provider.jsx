import { useCallback, useEffect, useMemo, useState } from 'react'
import { readStorage, removeStorage, writeStorage } from '../helpers/storage'
import { authenticateUser } from '../mocks/users'
import { AuthContext } from './auth-context'

const STORAGE_KEY = 'relatos:session'

const loadSession = () => {
  const stored = readStorage(STORAGE_KEY, null)
  return stored && typeof stored.id === 'string' ? stored : null
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(loadSession)

  useEffect(() => {
    if (user) writeStorage(STORAGE_KEY, user)
    else removeStorage(STORAGE_KEY)
  }, [user])

  const login = useCallback(async (identifier, password) => {
    const authenticated = await authenticateUser({ identifier, password })
    setUser(authenticated)
    return authenticated
  }, [])

  const logout = useCallback(() => setUser(null), [])

  const value = useMemo(
    () => ({ user, isAuthenticated: user !== null, login, logout }),
    [user, login, logout],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
