import { Navigate } from 'react-router-dom'
import Cookies from 'js-cookie'

function ProtectedRoute({ children }) {
  const isAuthenticated = !!Cookies.get('jwt_token')

  if (!isAuthenticated) {
    // redirect unauthenticated users to login
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
