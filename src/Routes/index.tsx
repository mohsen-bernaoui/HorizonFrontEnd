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
import FormationList from "@/BackOffice/Formation/List";
import AddFormation from "@/BackOffice/Formation/Add";
import EditFormation from "@/BackOffice/Formation/Edit";
import FormationDetails from "@/BackOffice/Formation/details";
import CourseList from "@/BackOffice/courses/List";
import AddCourse from "@/BackOffice/courses/add";
import EditCourse from "@/BackOffice/courses/Edit";
import AjouterClasse from "@/BackOffice/Class/add";import AjouterEnseignant from "@/BackOffice/Teacher/Add";
import AjouterSalle from "@/BackOffice/Salle/addSalle"
import UserDetails from "@/BackOffice/Student/Details";
import ClassDetails from "@/BackOffice/Class/Details";
import Etudentaffecter from "@/BackOffice/Class/etudentaffecter";
import Schedule from "@/BackOffice/Class/emploidetemps";import TeacherDetails from "@/BackOffice/Teacher/Details";
import SalaryList from "@/BackOffice/Teacher/Salary/List";
import MainTeacherDetails from "@/BackOffice/Teacher/MainDetails";import SalleList from "@/BackOffice/Salle/listSalle";
import UpdateSalle from "@/BackOffice/Salle/EditSalle"
import MainclassDetails from "@/BackOffice/Class/MainclassDetails";import AddAbsences from "@/BackOffice/Absences/addAbsences";
import ViewAbsences from "@/BackOffice/Absences/viewAbsences";
import AddGrades from "@/BackOffice/Grades/Add";
import GetGradeByStudent from "@/BackOffice/Grades/GetGradeByStudent";
import AddDiplome from "@/BackOffice/Diplomes/Add";
import ViewDiploma from "@/BackOffice/Diplomes/ViewDiploma";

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
        path: "/Formations",
        element: (
            <RequireAuth allowUnAuth={true}>
              <FormationList />
            </RequireAuth>
        ),
      },
      {
        path: "/Formations/Ajouter",
        element: (
            <RequireAuth allowUnAuth={true}>
              <AddFormation />
            </RequireAuth>
        ),
      },
      {
        path: "/Formations/update/:id",
        element: (
            <RequireAuth allowUnAuth={true}>
              <EditFormation />
            </RequireAuth>
        ),
      },
      {
        path: "/Formations/details/:formationId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <FormationDetails />
            </RequireAuth>
        ),
      },
      {
        path: "/Absence/Ajouter/:classId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <AddAbsences/>
            </RequireAuth>
        ),
      },
      {
        path: "/Etudiants/Absence/:studentId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <ViewAbsences/>
            </RequireAuth>
        ),
      },
      {
        path: "/Notes/Ajouter/:classId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <AddGrades/>
            </RequireAuth>
        ),
      },
      {
        path: "/Etudiants/Notes/:studentId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <GetGradeByStudent/>
            </RequireAuth>
        ),
      },
      {
        path: "/Courses",
        element: (
            <RequireAuth allowUnAuth={true}>
              <CourseList />
            </RequireAuth>
        ),
      },
      {
        path: "/Courses/Ajouter",
        element: (
            <RequireAuth allowUnAuth={true}>
              <AddCourse />
            </RequireAuth>
        ),
      },
      {
        path: "/Courses/update/:id",
        element: (
            <RequireAuth allowUnAuth={true}>
              <EditCourse />
            </RequireAuth>
        ),
      },
      {
        path: "/Diplomes/Ajouter/:classId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <AddDiplome />
            </RequireAuth>
        ),
      },
      {
        path: "/Etudiants/Diplomes/:studentId",
        element: (
            <RequireAuth allowUnAuth={true}>
              <ViewDiploma/>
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
              <MainclassDetails/>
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
