import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import LandingPage from './features/home/LandingPage.jsx'
import LoginPage from './features/auth/LoginPage.jsx'
import RegisterPage from './features/auth/RegisterPage.jsx'
import { GuestRoute, ProtectedRoute, RoleRedirect } from './features/auth/RouteGuards.jsx'
import AdminLayout from './features/admin/AdminLayout.jsx'
import AdminOverview from './features/admin/AdminOverview.jsx'
import AdminUsers from './features/admin/AdminUsers.jsx'
import AdminCatalog from './features/admin/AdminCatalog.jsx'
import UserLayout from './features/user/UserLayout.jsx'
import UserOverview from './features/user/UserOverview.jsx'
import UserCatalog from './features/user/UserCatalog.jsx'
import UserFavorites from './features/user/UserFavorites.jsx'
import UserProfile from './features/user/UserProfile.jsx'
import NotFoundPage from './features/notfound/NotFoundPage.jsx'

function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [location.pathname, location.hash])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route path="/dashboard" element={<RoleRedirect />} />

        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="usuarios" element={<AdminUsers />} />
            <Route path="catalogo" element={<AdminCatalog />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute role="user" />}>
          <Route path="/mi-cuenta" element={<UserLayout />}>
            <Route index element={<UserOverview />} />
            <Route path="catalogo" element={<UserCatalog />} />
            <Route path="favoritos" element={<UserFavorites />} />
            <Route path="perfil" element={<UserProfile />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
