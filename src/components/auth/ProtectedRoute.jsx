import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Container, Icon } from '../ui'

export function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <Container className="py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-secondary-container text-primary flex items-center justify-center mx-auto mb-4 animate-spin">
          <Icon name="progress_activity" size={32} />
        </div>
        <p className="font-body-md text-on-surface-variant font-medium">
          Verifying Fresh Nature session...
        </p>
      </Container>
    )
  }

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}
