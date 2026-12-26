import { Navigate } from "react-router-dom";
import { getUserRole } from "../utils/auth";

const ProtectedRoute = ({ children, roles = [] }: { children: JSX.Element; roles?: string[] }) => {
  const role = getUserRole();
  if (!role) return <Navigate to="/login" replace />;
  if (roles.length > 0 && !roles.includes(role)) return <Navigate to="/profile" replace />;
  return children;
};

export default ProtectedRoute;
