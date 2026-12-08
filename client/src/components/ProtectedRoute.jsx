import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLocalize } from '../hooks/useLang';

function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const localize = useLocalize();

  if (loading) {
    return <div className="admin-auth-loading">Loading…</div>;
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to={localize('/login')}
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
