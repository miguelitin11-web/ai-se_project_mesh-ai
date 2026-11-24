import {
  Outlet,
  Navigate,
  useLocation,
  useOutletContext,
} from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  const context = useOutletContext();
  const location = useLocation();
  console.log(location.pathname);
  if (isLoading) return null;
  return isAuthenticated ? (
    <Outlet context={context} />
  ) : (
    <Navigate to="/login" state={{ from: location.pathname }} replace />
  );
}

export function PublicRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return null;
  return isAuthenticated ? (
    <Navigate
      to={location.state ? location.state.from : "/knowledge"}
      replace
    />
  ) : (
    <Outlet />
  );
}
