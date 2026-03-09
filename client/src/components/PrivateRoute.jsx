import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const PrivateRoute = ({ children, role }) => {
  const { user, isAuthenticated } = useAuth()

  // Check authentication
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  // Check role-based access
  if (role && user.role !== role) {
    const redirectPath = user.role === 'admin' ? '/admin' : '/candidate'
    return <Navigate to={redirectPath} replace />
  }

  return children
}

export default PrivateRoute
