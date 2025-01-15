import { Navigate } from "react-router-dom";
import { getUserRole, getUserName } from "../utils/auth"; 

const ProtectedRoute = ({ children, roles = [] }) => {
  const token = localStorage.getItem("token"); 
  const userRole = token ? getUserRole() : null; 
  const username = getUserName(); 

 
  if (!token) {
    return <Navigate to="/login" />;
  }

  
  if (roles.length > 0 && !roles.includes(userRole)) {
    return <Navigate to={`/profile/${username}`} />;
  }

 
  return children;
};

export default ProtectedRoute;
