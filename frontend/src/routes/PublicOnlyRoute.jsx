import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PublicOnlyRoute() {
  const { token, user, loading } = useAuth();

  if (loading) {
    return <div className="page-state">Loading session...</div>;
  }

  if (token && user) {
    return <Navigate to={user.role === 'teacher' ? '/teacher' : '/dashboard'} replace />;
  }

  return <Outlet />;
}
