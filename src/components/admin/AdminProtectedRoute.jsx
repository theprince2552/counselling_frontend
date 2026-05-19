import { Navigate, Outlet } from "react-router-dom";
import { useAppContext } from "../../context/useAppContext";

export const AdminProtectedRoute = () => {
  const { adminUser } = useAppContext();

  if (!adminUser) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
};
