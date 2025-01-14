import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoutes";
import LoginComponent from "../Auth/login";
import CreateSubAdmin from "@/BackOffice/User/Create-SubAdmin/create-sub-admin";
import Dashboard from "@/BackOffice/Dashboard/Dashboard";
import AppSidebar from "@/Sidebar/app-sidebar";
import RequireAuth from "./RequireAuth ";
import StudentList from "@/BackOffice/Student/List";
import ClassList from "@/BackOffice/Class/List";
import TeacheList from "@/BackOffice/Teacher/List";
import AjouterEtudiant from "@/BackOffice/Student/Add";
import AjouterClasse from "@/BackOffice/Class/add";import AjouterEnseignant from "@/BackOffice/Teacher/Add";
import AjouterSalle from "@/BackOffice/Salle/addSalle"
import UserDetails from "@/BackOffice/Student/Details";
import ClassDetails from "@/BackOffice/Class/Details";
import Etudentaffecter from "@/BackOffice/Class/etudentaffecter";
import Schedule from "@/BackOffice/Class/emploidetemps";import TeacherDetails from "@/BackOffice/Teacher/Details";
import SalaryList from "@/BackOffice/Teacher/Salary/List";
import MainTeacherDetails from "@/BackOffice/Teacher/MainDetails";import SalleList from "@/BackOffice/Salle/listSalle";
import UpdateSalle from "@/BackOffice/Salle/EditSalle"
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
        path: "/Salles",
        element: (
          <RequireAuth allowUnAuth={true}>
              <SalleList/>
          </RequireAuth>
        ),
      },
      {
        path: "/Salles/addSalle",
        element: (
          <RequireAuth allowUnAuth={true}>
              <AjouterSalle/>
          </RequireAuth>
        ),
      },
      {
        path: "/Salles/UpdateSalle",
        element: (
          <RequireAuth allowUnAuth={true}>
              <UpdateSalle/>
          </RequireAuth>
        ),
      },
      {
        path: "/Salles",
        element: (
          <RequireAuth allowUnAuth={true}>
              <SalleList/>
          </RequireAuth>
        ),
      },
      {
        path: "/Salles/addSalle",
        element: (
          <RequireAuth allowUnAuth={true}>
              <AjouterSalle/>
          </RequireAuth>
        ),
      },
      {
        path: "/Salles/UpdateSalle",
        element: (
          <RequireAuth allowUnAuth={true}>
              <UpdateSalle/>
          </RequireAuth>
        ),
      },
      {
        path: "/Enseignant",
        element: (
            <RequireAuth allowUnAuth={true}>
              <TeacheList />
            </RequireAuth>
        ),
      },
      {
        path: "/Enseignant/Ajouter",
        element: (
            <RequireAuth allowUnAuth={true}>
              <AjouterEnseignant />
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
        path: "/Enseignant/details/:userId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <MainTeacherDetails />
            </RequireAuth>
        ),
      },
      {
        path: "/Enseignant/details/:userId/salaire",
        element: (
            <RequireAuth allowUnAuth={true}>
              <SalaryList />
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
