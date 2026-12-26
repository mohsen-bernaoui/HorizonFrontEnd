import { getUserRole } from "../utils/auth";
import { Navigate } from "react-router-dom";

const RequireAuth = ({ children }: { children: JSX.Element }) => {
  const token = getUserRole(); 

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children; 
};

export default RequireAuth;