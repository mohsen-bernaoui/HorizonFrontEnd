import React from "react";
import { Button } from "@/components/ui/button";
import { MultiSelect } from "@/components/ui/multi-select";
import { Input } from "@/components/ui/input";

interface FilterHeaderProps {
  filters: {
    nameSalle: string;
    dateCreated: string;
  };
  onApplyFilters: (appliedFilters: {
    nameSalle?: string;
    dateCreated?: string;
  }) => void;
  isCollapsed: boolean;
}

const FilterHeader: React.FC<FilterHeaderProps> = ({
  filters,
  onApplyFilters,
  isCollapsed,
}) => {
  const [localFilters, setLocalFilters] = React.useState(filters);

  const handleFilterChange = (key: keyof typeof localFilters, value: string) => {
    setLocalFilters((prevFilters) => ({ ...prevFilters, [key]: value }));
  };

  return (
    <div className="mb-4">
      {!isCollapsed && (
        <div className="p-4 bg-gray-50 rounded-lg shadow-sm grid gap-4 md:grid-cols-3">
          {/* NameSalle Filter */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Nom de la Salle
            </label>
            <Input
              type="text"
              value={localFilters.nameSalle}
              onChange={(e) => handleFilterChange("nameSalle", e.target.value)}
              placeholder="Rechercher par nom"
            />
          </div>

          {/* Date Created Filter */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Date de Création
            </label>
            <Input
              type="date"
              value={localFilters.dateCreated}
              onChange={(e) => handleFilterChange("dateCreated", e.target.value)}
            />
          </div>

          {/* Apply Filters Button */}
          <div className="col-span-full text-right">
            <Button
              className="text-white"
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
