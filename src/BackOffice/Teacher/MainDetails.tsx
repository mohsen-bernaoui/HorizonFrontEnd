import React, { useEffect, useState } from "react";
import { UserDetailsSidePanel } from "./Components/UserDetailsSidePanel";
import TeacherDetails from "./Details";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import SalaryList from "./Salary/List";
import { TeacherInfo } from "./Components/teacherInfo";
import TeacherSchedule from "./Schedule/Details";
import { useDeleteTeacher, useGetTeacherById } from "@/hooks/useTeacher";
import DeleteConfirmationDialog from "./Components/DeleteConfirmationModal";

const MainTeacherDetails: React.FC = () => {
  const [selectedAction, setSelectedAction] = useState<string>("personalInfo");
  const [searchParams] = useSearchParams();
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [teachersToDelete, setTeachersToDelete] = React.useState([]);
  const { userId } = useParams();
  const { data: teacher, isLoading, isError } = useGetTeacherById(userId);
  const { mutate: deleteTeacher } = useDeleteTeacher();
  const navigate = useNavigate();

  useEffect(() => {
    const action = searchParams.get("action");
    if (action) {
      setSelectedAction(action);
    }
  }, [searchParams]);

  const handleDeleteClick = () => {
    setTeachersToDelete([teacher]);
    setIsDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteTeacher(userId);
      setTeachersToDelete([]);
      setIsDialogOpen(false);
      setTimeout(() => {
        navigate("/Enseignant");
      }, 2000);
    } catch (error) {
      console.error("Error deleting teachers:", error);
    }
  };

  const renderContent = () => {
    switch (selectedAction) {
      case "personalInfo":
        return <TeacherInfo />;
      case "salary":
        return <SalaryList />;
      case "schedule":
        return <TeacherSchedule />;
      case "documents":
        return <div>Documents Associés Content</div>;
     
      default:
        return <div>Sélectionnez une action pour voir le contenu</div>;
    }
  };

  return (
    <div className="container mx-auto py-2 px-2">
      <div className="flex flex-col lg:flex-row gap-6 h-full">
        {/* Dynamic Content Area */}
        <div className="flex-grow w-full lg:w-72 h-full">{renderContent()}</div>

        {/* Side Panel */}
        <div className="flex-shrink-0 h-full">
          <UserDetailsSidePanel
            lastUpdated="05/01/2025"
            onButtonClick={(action: string) => {
              setSelectedAction(action);
              if (action === "delete") {
                handleDeleteClick();
              }
            }}          />
        </div>
      </div>
      <DeleteConfirmationDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        selectedTeachers={teachersToDelete}
      />
    </div>
  );
};

export default MainTeacherDetails;
