import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute() {
    const { isAuthenticated, isLoading } = useAuth();

    // Wait until backend verifies the cookie
    if (isLoading) {
        return <p>Checking authentication...</p>;
    }

    return isAuthenticated
        ? <Outlet />
        : <Navigate to="/login" replace />;
}

export default ProtectedRoute;