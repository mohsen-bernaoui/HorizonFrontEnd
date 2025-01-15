import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoutes";
import LoginComponent from "../Auth/login";
import CreateSubAdmin from "@/BackOffice/User/Create-SubAdmin/create-sub-admin";
import Dashboard from "@/BackOffice/Dashboard/Dashboard";
import AppSidebar from "@/Sidebar/app-sidebar";
import RequireAuth from "@/Routes/RequireAuth ";
import UserTable from "@/BackOffice/User/List-SubAdmin/UserTable";
import UserEdit from "@/BackOffice/User/Edit-SubAdmin/UserEdit";
import UserProfile from "@/BackOffice/User/Profile-SubAdmin/UserProfile";
import { getUserName } from "@/utils/auth";

const username = getUserName();

// Admin-specific routes
const adminRoutes = [
  {
    path: "/dashboard",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin"]}>
          <Dashboard />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/create-sub-admin",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin"]}>
          <CreateSubAdmin />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/list-sub-admin",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin"]}>
          <UserTable />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
];

// Shared routes for Admin and Sub-Admin
const sharedRoutes = [
  {
    path: "/profile/:username",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <UserProfile />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/edit-sub-admin/:username",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <UserEdit />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
];

// Define the main router structure with protection at the root level
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <RequireAuth>
        <AppSidebar /> {/* Wrap the entire sidebar and app structure with RequireAuth */}
      </RequireAuth>
    ),
    children: [
      ...adminRoutes,
      ...sharedRoutes,
      {
        path: "*",
        element: <Navigate to="/login" />, // Fallback to login if route not found
      },
    ],
  },
  {
    path: "/login",
    element: localStorage.getItem("token") ? (
      <Navigate to={`/profile/${username}`} replace />
    ) : (
      <LoginComponent />
    ),
  },
]);

export default router;
