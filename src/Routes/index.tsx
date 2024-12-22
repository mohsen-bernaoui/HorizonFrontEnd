import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoutes";
import LoginComponent from "../Auth/login";
import CreateSubAdmin from "@/BackOffice/User/Create-SubAdmin/create-sub-admin";
import Dashboard from "@/BackOffice/Dashboard/Dashboard";
import AppSidebar from "@/Sidebar/app-sidebar";
import RequireAuth from "./RequireAuth ";
import UserTable from "@/BackOffice/User/List-SubAdmin/UserTable";
import UserEdit from "@/BackOffice/User/Edit-SubAdmin/UserEdit";
import UserProfile from "@/BackOffice/User/Profile-SubAdmin/UserProfile";

// Define your routes
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppSidebar />,
    children: [
      {
        path: "/dashboard",
        element: (
          <RequireAuth>
            <ProtectedRoute roles={["admin", "sub-admin"]}>
              <Dashboard />
            </ProtectedRoute>
          </RequireAuth>
        ),
        errorElement: <div>Error loading the Dashboard. Please try again.</div>,
      },
      {
        path: "/create-sub-admin",
        element: (
          <RequireAuth allowUnAuth={true}>
            <CreateSubAdmin />
          </RequireAuth>
        ),
      },
      {
        path: "/List-Sub-Admin",
        element: (
          <RequireAuth allowUnAuth={true}>
            <UserTable />
          </RequireAuth>
        ),
      },
      {
        path:"/profile-sub-admin/:userId",
        element: (
          <RequireAuth allowUnAuth={true}>
            <UserProfile userId={":userId"} />
          </RequireAuth>
        ),
      },
      {
        path: "/edit-sub-admin/:userId",
        element: (
          <RequireAuth allowUnAuth={true}>
            <UserEdit userId={":userId"} />
          </RequireAuth>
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
      <RequireAuth allowUnAuth={true}>
        <LoginComponent />
      </RequireAuth>
    ),
  },
]);

export default router;
