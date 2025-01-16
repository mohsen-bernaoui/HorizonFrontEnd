import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ClasseDetailsSidePanel } from "./Components/ClasseDetailsSidePanel";
import ClassDetails from "./Details";
import Etudentaffecter from "./etudentaffecter";
import Schedule from "./emploidetemps";
import Diplomes from "../Diplomes/Add";
const MainclassDetails: React.FC = () => {
  const [selectedAction, setSelectedAction] = useState<string>("Detailclasse");
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const action = searchParams.get("action");
    if (action) {
      setSelectedAction(action);
    }
  }, [searchParams]);

  const renderContent = () => {
    switch (selectedAction) {
      case "Detailclasse":
        return <ClassDetails/>;
      case "etudentaffecté":
        return <Etudentaffecter/>;
      case "emploidutemps":
        return <Schedule/>
      case "remiseDiplome":
        return <Diplomes/>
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
          <ClasseDetailsSidePanel
            lastUpdated="05/01/2025"
            onButtonClick={(action: string) => setSelectedAction(action)}
          />
        </div>
      </div>
    </div>
  );
};

export default MainclassDetails;
