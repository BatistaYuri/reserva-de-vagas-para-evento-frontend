import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useAuth } from '../features/auth/context/useAuth'

export function ProtectedRoute() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    const returnTo = `${location.pathname}${location.search}${location.hash}`

    return <Navigate to="/login" replace state={{ returnTo }} />
  }

  return <Outlet />
}
