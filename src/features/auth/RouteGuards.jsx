import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../shared/hooks/useAuth.js'
import LoadingScreen from '../../shared/components/LoadingScreen.jsx'

function dashboardPathFor(user) {
  return user?.role === 'admin' ? '/admin' : '/mi-cuenta'
}

export function ProtectedRoute({ role }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingScreen />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (role && user.role !== role) return <Navigate to={dashboardPathFor(user)} replace />

  return <Outlet />
}

export function GuestRoute() {
  const { user, loading } = useAuth()

  if (loading) return <LoadingScreen />
  if (user) return <Navigate to={dashboardPathFor(user)} replace />

  return <Outlet />
}

export function RoleRedirect() {
  const { user, loading } = useAuth()

  if (loading) return <LoadingScreen />
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={dashboardPathFor(user)} replace />
}
