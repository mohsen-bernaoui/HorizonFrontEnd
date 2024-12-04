import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoutes";
import LoginComponent from "../Auth/login";
import CreateSubAdmin from "@/BackOffice/Create-SubAdmin/create-sub-admin";
import Dashboard from "@/BackOffice/Dashboard/Dashboard";
import AppSidebar from "@/Sidebar/app-sidebar";
import ErrorBoundary from "./ErrorBoundary";
import RequireAuth from "./RequireAuth ";

// Define your routes
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppSidebar />,
    children: [
      {
        path: "/dashboard",
        element: (
          <ErrorBoundary>
            <RequireAuth>
              <ProtectedRoute roles={["admin", "sub-admin"]}>
                <Dashboard />
              </ProtectedRoute>
            </RequireAuth>
          </ErrorBoundary>
        ),
        errorElement: <div>Error loading the Dashboard. Please try again.</div>,
      },
      {
        path: "/create-sub-admin",
        element: (
          <ErrorBoundary>
            <RequireAuth allowUnAuth={true}>
              <CreateSubAdmin />
            </RequireAuth>
          </ErrorBoundary>
        ),
        errorElement: (
          <div>Error loading the Create Sub-Admin page. Please try again.</div>
        ),
      },
      {
        path: "*",
        element: <Navigate to="/login" />, // Redirect all other paths to the login page
      },
    ],
  },
  {
    path: "/login",
    element: (
      <ErrorBoundary>
        <RequireAuth allowUnAuth={true}>
          <LoginComponent />
        </RequireAuth>
      </ErrorBoundary>
    ),
  },
]);

export default router;
