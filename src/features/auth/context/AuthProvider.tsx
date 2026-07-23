import { useEffect, useState, type PropsWithChildren } from 'react'
import { useNavigate } from 'react-router-dom'

import { setUnauthorizedHandler } from '../../../lib/api-client'
import { AuthContext } from './auth-context'
import {
  clearStoredToken,
  getStoredToken,
  storeToken,
} from '../utils/auth-storage'

export function AuthProvider({ children }: PropsWithChildren) {
  const navigate = useNavigate()
  const [token, setToken] = useState<string | null>(getStoredToken)

  useEffect(() => {
    return setUnauthorizedHandler(() => {
      clearStoredToken()
      setToken(null)
      navigate('/login', {
        replace: true,
        state: { sessionExpired: true },
      })
    })
  }, [navigate])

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
