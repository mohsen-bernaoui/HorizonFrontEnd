import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoutes";
import LoginComponent from "../Auth/login";
import CreateSubAdmin from "@/BackOffice/User/Create-SubAdmin/create-sub-admin";
import Dashboard from "@/BackOffice/Dashboard/Dashboard";
import AppSidebar from "@/Sidebar/app-sidebar";
import RequireAuth from "./RequireAuth ";
import StudentList from "@/BackOffice/Student/List";
import ClassList from "@/BackOffice/Class/List";
import AjouterEtudiant from "@/BackOffice/Student/Add";
import AjouterClasse from "@/BackOffice/Class/add";import UserDetails from "@/BackOffice/Student/Details";
import ClassDetails from "@/BackOffice/Class/Details";
import Etudentaffecter from "@/BackOffice/Class/etudentaffecter";
import Schedule from "@/BackOffice/Class/emploidetemps";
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
        path: "/Etudiants",
        element: (
            <RequireAuth allowUnAuth={true}>
              <StudentList />
            </RequireAuth>
        ),
      },
      {
        path: "/Etudiants/Ajouter",
        element: (
            <RequireAuth allowUnAuth={true}>
              <AjouterEtudiant />
            </RequireAuth>
        ),
      },
      {
        path: "/Etudiants/details/:userId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <UserDetails />
            </RequireAuth>
        ),
      },
      {
        path: "/Classe",
        element: (
            <RequireAuth allowUnAuth={true}>
              <ClassList />
            </RequireAuth>
        ),
      },
      {
        path: "/Classe/Ajouter",
        element: (
            <RequireAuth allowUnAuth={true}>
              <AjouterClasse />
            </RequireAuth>
        ),
      },
      {
        path: "/Classe/details/:ClasseId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <ClassDetails/>
            </RequireAuth>
        ),
      },
      {
        path: "/Classe/etudentaffecter/:ClasseId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <Etudentaffecter/>
            </RequireAuth>
        ),
      },
      {
        path: "/Classe/emploi/:ClasseId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <Schedule/>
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
