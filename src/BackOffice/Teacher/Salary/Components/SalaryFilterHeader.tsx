import React from "react";
import { Button } from "@/components/ui/button";
import { MultiSelect } from "@/components/ui/multi-select";
import { Checkbox } from "@/components/ui/checkbox";

interface SalaryFilterHeaderProps {
  filters: {
    year: string[];
    month: string[];
    paymentMethod: string[];
    isPaid: boolean;
  };
  onApplyFilters: (appliedFilters: {
    year?: string[];
    month?: string[];
    paymentMethod?: string[];
    isPaid?: boolean;
  }) => void;
  isCollapsed: boolean;
}

const SalaryFilterHeader: React.FC<SalaryFilterHeaderProps> = ({
  filters,
  onApplyFilters,
  isCollapsed,
}) => {
  const [localFilters, setLocalFilters] = React.useState(filters);

  // Dynamically generate years from 2015 to the current year
  const years = React.useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from({ length: currentYear - 2015 + 1 }, (_, i) => (2015 + i).toString());
  }, []);

  const months = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ];
  const paymentMethods = ["Virement bancaire", "Chèque", "Espèces", "Autre"];

  const handleFilterChange = (key: keyof typeof localFilters, value: any) => {
    setLocalFilters((prevFilters) => ({ ...prevFilters, [key]: value }));
  };

  return (
    <div className="mb-4">
      {!isCollapsed && (
        <div className="p-4 bg-gray-50 rounded-lg shadow-sm grid gap-4 md:grid-cols-3">
          {/* Year Filter */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Années
            </label>
            <MultiSelect
              options={years.map((year) => ({ label: year, value: year }))}
              defaultValue={localFilters.year}
              onValueChange={(selected) => handleFilterChange("year", selected)}
              placeholder="Sélectionnez les années"
            />
          </div>

          {/* Month Filter */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Mois
            </label>
            <MultiSelect
              options={months.map((month) => ({ label: month, value: month }))}
              defaultValue={localFilters.month}
              onValueChange={(selected) => handleFilterChange("month", selected)}
              placeholder="Sélectionnez les mois"
            />
          </div>

          {/* Payment Method Filter */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Méthodes de paiement
            </label>
            <MultiSelect
              options={paymentMethods.map((method) => ({
                label: method,
                value: method,
              }))}
              defaultValue={localFilters.paymentMethod}
              onValueChange={(selected) =>
                handleFilterChange("paymentMethod", selected)
              }
              placeholder="Sélectionnez les méthodes"
            />
          </div>

          {/* Paid/Unpaid Checkbox */}
          <div className="col-span-full flex items-center space-x-2">
            <Checkbox
              checked={localFilters.isPaid}
              onCheckedChange={(checked) =>
                handleFilterChange("isPaid", !!checked)
              }
            />
            <label className="text-sm font-medium text-gray-700">
              Afficher uniquement les salaires payés
            </label>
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

export default SalaryFilterHeader;
