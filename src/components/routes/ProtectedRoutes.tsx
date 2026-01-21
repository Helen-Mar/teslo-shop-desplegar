import { useAuthStore } from "@/store/auth.store";
import type { PropsWithChildren } from "react"
import { Navigate } from "react-router";

export const AuthenticatedRoute = ({children}: PropsWithChildren) => {
    const { authStatus } = useAuthStore();
    if (authStatus === 'checking') return null;

    if (authStatus === 'not-authenticated') return <Navigate to="/auth/login" />
    
    return children;
}

// No enteramente neceario porque es una ruta publica
export const NotAuthenticatedRoute = ({children}: PropsWithChildren) => {
    const { authStatus } = useAuthStore();
    if (authStatus === 'checking') return null;

    if (authStatus === 'authenticated') return <Navigate to="/" />

    return children;
}

export const AdminRoute = ({children}: PropsWithChildren) => {
    const { authStatus, isAdmin } = useAuthStore();
    if (authStatus === 'checking') return null;

    // pathname, useParams mediante query parameters para redirigir a la pag donde se encontraba el usuario
    if (authStatus === 'not-authenticated') return <Navigate to="/auth/login" />

    if (!isAdmin()) return <Navigate to="/" />

    return children;
}