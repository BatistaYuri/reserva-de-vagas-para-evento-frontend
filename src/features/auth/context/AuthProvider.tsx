import { useState, type PropsWithChildren } from 'react'

import { AuthContext } from './auth-context'
import {
  clearStoredToken,
  getStoredToken,
  storeToken,
} from '../utils/auth-storage'

export function AuthProvider({ children }: PropsWithChildren) {
  const [token, setToken] = useState<string | null>(getStoredToken)

  function login(accessToken: string) {
    storeToken(accessToken)
    setToken(accessToken)
  }

  function logout() {
    clearStoredToken()
    setToken(null)
  }

  return (
    <AuthContext value={{ isAuthenticated: Boolean(token), login, logout, token }}>
      {children}
    </AuthContext>
  )
}
