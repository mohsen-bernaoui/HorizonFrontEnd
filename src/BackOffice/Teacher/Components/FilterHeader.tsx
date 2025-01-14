import React from "react";
import { Button } from "@/components/ui/button";
import { MultiSelect } from "@/components/ui/multi-select";
import { statesOfTunisia } from "@/data/states-of-tunisia";
import { useFormations } from "@/hooks/useFormation";
import { useCourses } from "@/hooks/useCourse";

interface FilterHeaderProps {
  filters: {
    state: string[];
    formation: string[];
    course: string[];
  };
  onApplyFilters: (appliedFilters: {
    state?: string[];
    formation?: string[];
    course?: string[];
  }) => void;
  isCollapsed: boolean;
}

const FilterHeader: React.FC<FilterHeaderProps> = ({
  filters,
  onApplyFilters,
  isCollapsed,
}) => {
  const [localFilters, setLocalFilters] = React.useState(filters);

  const { data: formations } = useFormations();
  const { data: courses } = useCourses();

  const handleFilterChange = (
    key: keyof typeof localFilters,
    value: string[]
  ) => {
    setLocalFilters((prevFilters) => ({ ...prevFilters, [key]: value }));
  };

  return (
    <div className="mb-4">
      {!isCollapsed && (
        <div className="p-4 bg-gray-50 rounded-lg shadow-sm grid gap-4 md:grid-cols-3">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              États
            </label>
            <MultiSelect
              options={statesOfTunisia}
              defaultValue={localFilters.state}
              onValueChange={(selected) =>
                handleFilterChange("state", selected)
              }
              placeholder="Sélectionnez les états"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Formations
            </label>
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
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Matieres
            </label>
            <MultiSelect
              options={
                courses?.map((course) => ({
                  label: course.name,
                  value: course._id,
                })) || []
              }
              defaultValue={localFilters.course}
              onValueChange={(selected) =>
                handleFilterChange("course", selected)
              }
              placeholder="Sélectionnez les matieres"
            />
          </div>
          <div className="col-span-full text-right">
            <Button
              className=" text-white"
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
