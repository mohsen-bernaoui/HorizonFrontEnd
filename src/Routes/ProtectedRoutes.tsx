import { Navigate } from "react-router-dom";
import { getUserRole } from "../utils/auth"; // Utility function to get the user role

const ProtectedRoute = ({ children, roles = [] }) => {
  const token = localStorage.getItem("token"); // Check for the token in localStorage
  const userRole = token ? getUserRole() : null; // Retrieve the user's role from the token (if present)

  // If not authenticated, redirect to the login page
  if (!token) {
    return <Navigate to="/login" />;
  }

  // If the user doesn't have the necessary role, redirect to unauthorized page
  if (roles.length > 0 && !roles.includes(userRole)) {
    return <Navigate to="/unauthorized" />;
  }

  return children; // Render the protected content if authenticated and authorized
};

export default ProtectedRoute;
