import { Navigate, Outlet } from "react-router-dom";
import { useAuthActions } from "../hooks/useAuth.hook";

interface ProtectedRouteProps {
  allowedRoles: string[];
}

export const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const { user } = useAuthActions();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const userRole = user.role?.toUpperCase();
  const isAllowed = allowedRoles.some(
    (role) => role.toUpperCase() === userRole,
  );

  if (!isAllowed) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};
