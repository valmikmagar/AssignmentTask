import { Navigate, Outlet } from 'react-router-dom';
import { getToken } from '../api/auth';

interface PrivateRouteProps {
  allowedRoles?: string[];
}

export const PrivateRoute = ({ allowedRoles }: PrivateRouteProps) => {
  const token = getToken();
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles) {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const userRole = payload.role;
    
    if (!allowedRoles.includes(userRole)) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return <Outlet />;
};

