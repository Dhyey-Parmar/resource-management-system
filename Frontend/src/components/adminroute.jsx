import { Navigate } from "react-router-dom";
import { useAuth } from "./authorization.jsx";

function AdminRoute({ children }) {
  const { user } = useAuth();

  if (user?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default AdminRoute;
