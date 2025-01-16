import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoutes";
import LoginComponent from "../Auth/login";
import CreateSubAdmin from "@/BackOffice/User/Create-SubAdmin/create-sub-admin";
import Dashboard from "@/BackOffice/Dashboard/Dashboard";
import AppSidebar from "@/Sidebar/app-sidebar";
import RequireAuth from "@/Routes/RequireAuth ";
import StudentList from "@/BackOffice/Student/List";
import ClassList from "@/BackOffice/Class/List";
import TeacherList from "@/BackOffice/Teacher/List";
import AjouterEtudiant from "@/BackOffice/Student/Add";
import AjouterClasse from "@/BackOffice/Class/add";
import AjouterEnseignant from "@/BackOffice/Teacher/Add";
import AjouterSalle from "@/BackOffice/Salle/addSalle";
import UserDetails from "@/BackOffice/Student/Details";
import ClassDetails from "@/BackOffice/Class/Details";
import Etudentaffecter from "@/BackOffice/Class/etudentaffecter";
import Schedule from "@/BackOffice/Class/emploidetemps";
import TeacherDetails from "@/BackOffice/Teacher/Details";
import SalaryList from "@/BackOffice/Teacher/Salary/List";
import MainTeacherDetails from "@/BackOffice/Teacher/MainDetails";
import SalleList from "@/BackOffice/Salle/listSalle";
import UpdateSalle from "@/BackOffice/Salle/EditSalle";
import MainclassDetails from "@/BackOffice/Class/MainclassDetails";
import AddAbsences from "@/BackOffice/Absences/addAbsences";
import ViewAbsences from "@/BackOffice/Absences/viewAbsences";
import AddGrades from "@/BackOffice/Grades/Add";
import GetGradeByStudent from "@/BackOffice/Grades/GetGradeByStudent";
import AddDiplome from "@/BackOffice/Diplomes/Add";
import ViewDiploma from "@/BackOffice/Diplomes/ViewDiploma";
import CourseList from "@/BackOffice/courses/List";
import AddCourse from "@/BackOffice/courses/add";
import EditCourse from "@/BackOffice/courses/Edit";
import FormationList from "@/BackOffice/Formation/List";
import AddFormation from "@/BackOffice/Formation/Add";
import EditFormation from "@/BackOffice/Formation/Edit";
import FormationDetails from "@/BackOffice/Formation/details";
import { getUserName } from "@/utils/auth";
import UserTable from "@/BackOffice/User/List-SubAdmin/UserTable";
import UserProfile from "@/BackOffice/User/Profile-SubAdmin/UserProfile";
import UserEdit from "@/BackOffice/User/Edit-SubAdmin/UserEdit";
import InvoiceList from "@/BackOffice/Invoice/List";
import InvoiceDetails from "@/BackOffice/Invoice/Details";
const username = getUserName();
// Admin routes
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

// Shared routes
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
  {
    path: "/Etudiants",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <StudentList />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Etudiants/Ajouter",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <AjouterEtudiant />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Salles",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <SalleList />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Salles/addSalle",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <AjouterSalle />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Salles/UpdateSalle",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <UpdateSalle />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Courses",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <CourseList />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Courses/Ajouter",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <AddCourse />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Courses/update/:id",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <EditCourse />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Formations",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <FormationList />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Formations/Ajouter",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <AddFormation />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Formations/update/:id",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <EditFormation />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Formations/details/:formationId",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <FormationDetails />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Diplomes/Ajouter/:classId",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <AddDiplome />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Etudiants/Diplomes/:studentId",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <ViewDiploma />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Absence/Ajouter/:classId",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <AddAbsences />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Etudiants/Absence/:studentId",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <ViewAbsences />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Notes/Ajouter/:classId",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <AddGrades />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Etudiants/Notes/:studentId",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <GetGradeByStudent />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Enseignant",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <TeacherList />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Enseignant/Ajouter",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <AjouterEnseignant />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Etudiants/details/:userId",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <UserDetails />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Classe",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <ClassList />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Classe/Ajouter",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <AjouterClasse />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Classe/details/:ClasseId",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <MainclassDetails />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Factures/details/:invoiceId",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <InvoiceDetails />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Factures",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <InvoiceList />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Enseignant/details/:userId",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <MainTeacherDetails />
        </ProtectedRoute>
      </RequireAuth>
    ),
  },
  {
    path: "/Enseignant/details/:userId/salaire",
    element: (
      <RequireAuth>
        <ProtectedRoute roles={["admin", "sub-admin"]}>
          <SalaryList />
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
        <>
          <AppSidebar />
        </>
      </RequireAuth>
    ),
    children: [
      ...adminRoutes,
      ...sharedRoutes,
      {
        path: "*",
        element: <Navigate to="/login" />,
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
