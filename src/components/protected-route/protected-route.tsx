import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from '../../services/store';
import { Preloader } from '@ui';

type ProtectedRouteProps = {
  children: React.ReactElement;
  onlyUnAuth?: boolean;
};

export const ProtectedRoute = ({
  children,
  onlyUnAuth = false
}: ProtectedRouteProps) => {
  const { isAuth, loading } = useSelector((state) => state.user);
  const location = useLocation();

  if (loading) {
    return <Preloader />;
  }

  if (isAuth && onlyUnAuth) {
    return <Navigate to={location.state?.from || '/'} replace />;
  }
  if (!isAuth && !onlyUnAuth) {
    return <Navigate to='/login' state={{ from: location }} replace />;
  }
  return children;
};
