import React from "react";
import { Button } from "@/components/ui/button";
import { MultiSelect } from "@/components/ui/multi-select";
import { useFormations } from "@/hooks/useFormation";

interface FilterHeaderProps {
  filters: {
    state: string[];
    formation: string[];
    classId: string[];
  };
  onApplyFilters: (appliedFilters: {
    state?: string[];
    formation?: string[];
    classId?: string[];
  }) => void;
  isCollapsed: boolean; 
}

const FilterHeader: React.FC<FilterHeaderProps> = ({
  filters,
  onApplyFilters,
  isCollapsed 
}) => {
  const [localFilters, setLocalFilters] = React.useState(filters);

  const { data: formations } = useFormations();
  const classes = ["State 1", "State 2", "State 3"];
  const states = ["State 1", "State 2", "State 3"];

  const handleFilterChange = (key: keyof typeof localFilters, value: string[]) => {
    setLocalFilters((prevFilters) => ({ ...prevFilters, [key]: value }));
  };

  return (
    <div className="mb-4">
      
      {!isCollapsed && (
        <div className="p-4 bg-gray-50 rounded-lg shadow-sm grid gap-4 md:grid-cols-3">
          {/* Filters */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-2">États</label>
            <MultiSelect
              options={states.map((state) => ({ label: state, value: state }))}
              defaultValue={localFilters.state}
              onValueChange={(selected) => handleFilterChange("state", selected)}
              placeholder="Sélectionnez les états"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-2">Formations</label>
            <MultiSelect
              options={
                formations?.map((formation) => ({
                  label: formation.name,
                  value: formation._id,
                })) || []
              }
              defaultValue={localFilters.formation}
              onValueChange={(selected) =>
                handleFilterChange("formation", selected)
              }
              placeholder="Sélectionnez les formations"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-2">Classes</label>
            <MultiSelect
              options={
                classes?.map((classData) => ({
                  label: classData,
                  value: classData,
                })) || []
              }
              defaultValue={localFilters.classId}
              onValueChange={(selected) => handleFilterChange("classId", selected)}
              placeholder="Sélectionnez les classes"
            />
          </div>

          {/* Apply Filters Button */}
          <div className="col-span-full text-right mt-4">
            <Button
              className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg"
              onClick={() => onApplyFilters(localFilters)}
            >
              Appliquer les Filtres
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterHeader;