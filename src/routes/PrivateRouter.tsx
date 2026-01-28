import Loadable from "@/layouts/shared/loadable/Loadable";
import { lazy, useEffect, useState } from "react";
import { Navigate } from "react-router-dom"
const FullLayout = Loadable(lazy(() => import('@/layouts/full/full-layout')));


export const PrivateRoute = () => {
        const isAuthenticated = sessionStorage.getItem("accessToken");
            const [auth, setAuth] = useState(isAuthenticated);

        useEffect(() => {
        setAuth(isAuthenticated)
    }, [isAuthenticated]);
  return (
    auth ? <FullLayout /> : <Navigate to="/auth/login" />
  )
}


