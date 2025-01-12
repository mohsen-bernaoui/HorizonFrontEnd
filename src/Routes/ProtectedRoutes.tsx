import { Navigate } from "react-router-dom";
import { getUserRole,getUserName } from "../utils/auth"; // Utility function to get the user role

const ProtectedRoute = ({ children, roles = [] }) => {
  const token = localStorage.getItem("token"); // Check for the token in localStorage
  const userRole = token ? getUserRole() : null; // Retrieve the user's role from the token (if present)
  const username = getUserName(); // Retrieve the user's username from the token (if present)
  if (!token) {
    return <Navigate to="/login" />;
  }

  if (roles.length > 0 && !roles.includes(userRole)) {
    return <Navigate to={`/profile/${username}`} />;
  }

  return children; // Render the protected content if authenticated and authorized
};

export default ProtectedRoute;
