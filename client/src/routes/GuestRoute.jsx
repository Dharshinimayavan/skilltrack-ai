import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
export default function GuestRoute() {
  const { user, loading } = useAuth();
  const { state } = useLocation();
  if (loading) return <p className="p-10 text-center" role="status">Loading…</p>;
  return user ? <Navigate to={state?.from?.pathname || '/app'} replace /> : <Outlet />;
}
