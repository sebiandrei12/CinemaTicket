import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./auth-context.js";

export default function ProtectedRoute() {
    const { user, checking } = useAuth(); const location = useLocation();
    if (checking) return <p className="info" data-testid="loading">Se verifică sesiunea...</p>;
    return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;
}
