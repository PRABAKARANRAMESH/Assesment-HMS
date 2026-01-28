import Loadable from "@/layouts/shared/loadable/Loadable";
import { lazy } from "react";
import { Navigate } from "react-router-dom";
const AuthLayout = Loadable(lazy(() => import('@/layouts/auth/auth-layout')));


export const PublicRoute = () => {
  const isAuthenticated = sessionStorage.getItem("accessToken");

  return ! isAuthenticated ? <AuthLayout/> : <Navigate to="/invoices" />;
};