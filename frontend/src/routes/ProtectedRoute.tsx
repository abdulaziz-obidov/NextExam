import { Navigate, Outlet } from 'react-router-dom';
import { clearSession, getAccessToken, getStoredUser, type UserRole } from '../shared/utils/session';

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const token = getAccessToken();
  const user = getStoredUser();

  if (!token || !user) {
    clearSession();
    return <Navigate to="/auth" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'ADMIN' ? '/admin' : '/student'} replace />;
  }

  return <Outlet />;
}
