import { Navigate, Outlet, useLocation } from 'react-router'
import { LOGIN_PATH } from '../../constants/paths'
import { useAuth } from '../../hooks/use-auth'

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated)
    return <Navigate to={LOGIN_PATH} replace state={{ from: location }} />

  return children ?? <Outlet />
}
