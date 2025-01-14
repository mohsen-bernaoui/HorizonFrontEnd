import React, { useEffect, useState } from "react";
import { UserDetailsSidePanel } from "./Components/UserDetailsSidePanel";
import TeacherDetails from "./Details";
import { useSearchParams } from "react-router-dom";
import SalaryList from "./Salary/List";
import { TeacherInfo } from "./Components/teacherInfo";
import TeacherSchedule from "./Schedule/Details";
const teacherData = {
  id: "T12345",
  name: "Jane Doe",
  department: "Mathematics",
  subjects: ["Algebra", "Geometry", "Calculus"],
  yearsOfService: 10,
  classesPerWeek: 15,
  studentsCount: 150,
};
const MainTeacherDetails: React.FC = () => {
  const [selectedAction, setSelectedAction] = useState<string>("personalInfo");
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const action = searchParams.get("action");
    if (action) {
      setSelectedAction(action);
    }
  }, [searchParams]);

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
      case "delete":
        return <div>Suppression Content (Confirmation Dialog, etc.)</div>;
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
            onButtonClick={(action: string) => setSelectedAction(action)}
          />
        </div>
      </div>
    </div>
  );
};

export default MainTeacherDetails;
