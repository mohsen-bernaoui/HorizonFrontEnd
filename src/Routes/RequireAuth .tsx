import { Navigate } from "react-router-dom";

const RequireAuth = ({ children, allowUnAuth = false }) => {
  const token = localStorage.getItem("token"); // Check for the token in localStorage

  // If no token is found and the route requires authentication, redirect to the login page
  if (!token && !allowUnAuth) {
    return <Navigate to="/login" replace />;
  }

  return children; // If the token exists or the route allows unauthenticated users, render children
};

export default RequireAuth;
