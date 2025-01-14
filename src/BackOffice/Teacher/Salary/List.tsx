import * as React from "react";
import {
  Table,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import { Checkbox } from "@/components/ui/checkbox";
import useDebounce from "@/hooks/useDebounce";
import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from "react-router-dom";
import { UserX, Archive } from "lucide-react";
import SalaryFilterHeader from "./Components/SalaryFilterHeader";
import { useDeleteSalary, useFetchSalariesByTeacher } from "@/hooks/useSalary";
import AddSalaryModal from "./Add";
import DeleteSalaryConfirmationDialog from "./Components/DeleteConfirmationModal";
import Payslip from "./Details";

const SalaryList = () => {
  const { userId } = useParams();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isCollapsed, setIsCollapsed] = React.useState(true);
  const itemsPerPage = 6;
  const [selectedSalaries, setSelectedSalaries] = React.useState<string[]>([]);
  const [selectedSalary, setSelectedSalary] = React.useState();

  const [filters, setFilters] = React.useState({
    year: [],
    month: [],
    paymentMethod: [],
    isPaid: false,
  });
  const [salariesToDelete, setSalariesToDelete] = React.useState([]);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isInfoDialogOpen, setIsInfoDialogOpen] = React.useState(false);

  const navigate = useNavigate();

  const { data, error, isLoading } = useFetchSalariesByTeacher(userId);
  const { mutate: deleteSalary } = useDeleteSalary();
  const totalPages = Math.ceil(data?.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const paginatedData = data?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleApplyFilters = (appliedFilters: Partial<typeof filters>) => {
    setFilters((prevFilters) => ({ ...prevFilters, ...appliedFilters }));
    setCurrentPage(1);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "long",
      year: "numeric",
    };
    return new Intl.DateTimeFormat("fr-FR", options).format(date);
  };

  const handleSalarySelect = (salaryId: string) => {
    setSelectedSalaries((prevSelected) => {
      if (prevSelected.includes(salaryId)) {
        return prevSelected.filter((id) => id !== salaryId);
      } else {
        return [...prevSelected, salaryId];
      }
    });
  };

  const handleSelectAll = () => {
    if (selectedSalaries.length === paginatedData?.length) {
      setSelectedSalaries([]);
    } else {
      const allsalariesIds = paginatedData?.map((salary) => salary._id);
      setSelectedSalaries(allsalariesIds || []);
    }
  };

  const handleDeleteClick = () => {
    setSalariesToDelete(selectedSalaries);
    setIsDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      for (const salaryId of selectedSalaries) {
        await deleteSalary(salaryId);
      }
      setSalariesToDelete([]);
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error deleting salaries:", error);
    }
  };

  const handleInfoClick = (salary) => {
    setIsInfoDialogOpen(true);
    setSelectedSalary(salary)
  };

  function formatDateToMonthYear(date) {
    const options = { year: "numeric", month: "long" };
    let formattedDate = new Date(date).toLocaleDateString("fr-FR", options);
    formattedDate =
      formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
    return formattedDate.replace(" ", ", ");
  }
  return (
    <div className="mx-auto mb-12 py-4 px-6 bg-white rounded-md max-w-7xl">
      <div className="text-center text-xl font-semibold">
        Liste des salaires
      </div>
      <div className="mb-4 flex items-end justify-between gap-4 rounded-lg shadow-md p-2 border">
        <AddSalaryModal />
        {selectedSalaries.length > 0 && (
          <div className="flex gap-2 justify-end">
            <Button
              onClick={handleDeleteClick}
              className="flex items-center justify-center px-4 py-2 rounded-md bg-red-600 text-white shadow hover:bg-red-700"
            >
              <UserX />
              <span>Supprimer</span>
            </Button>

            <Button
              onClick={() => {
                console.log("Archive students:", selectedSalaries);
              }}
              className="flex items-center justify-center px-4 py-2 rounded-md bg-yellow-500 text-white shadow hover:bg-yellow-600"
            >
              <Archive />
              <span>Archiver</span>
            </Button>
          </div>
        )}

        <Button
          onClick={() => setIsCollapsed((prev) => !prev)}
          className="w-1/6"
        >
          {isCollapsed ? "Afficher les filtres" : "Masquer les filtres"}
        </Button>
      </div>

      <SalaryFilterHeader
        filters={filters}
        onApplyFilters={handleApplyFilters}
        isCollapsed={isCollapsed}
      />
      <div className=" rounded-lg border shadow-md">
        <Table>
          <thead>
            <TableRow>
              <TableHead>
                <Checkbox
                  checked={selectedSalaries.length === paginatedData?.length}
                  onCheckedChange={handleSelectAll}
                  id="select-all"
                />
              </TableHead>
              <TableHead>Date de paiement</TableHead>
              <TableHead>Mois</TableHead>
              <TableHead>Montant</TableHead>
              <TableHead>Methode</TableHead>
              <TableHead>Etat</TableHead>
            </TableRow>
          </thead>

          <TableBody>
            {paginatedData?.length > 0 ? (
              paginatedData.map((salary) => (
                <TableRow key={salary._id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedSalaries.includes(salary._id)}
                      onCheckedChange={() => handleSalarySelect(salary._id)}
                      id={`select-teacher-${salary._id}`}
                    />
                  </TableCell>
                  <TableCell>{formatDate(salary?.paymentDate)}</TableCell>
                  <TableCell>{formatDateToMonthYear(salary?.month)}</TableCell>
                  <TableCell>{salary?.amount} DT</TableCell>
                  <TableCell>{salary?.method}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center px-3 py-1 text-sm font-medium rounded-full ${
                        new Date(salary?.paymentDate) < new Date()
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {new Date(salary?.paymentDate) < new Date()
                        ? "Payé"
                        : "Non Payé"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Button 
                    onClick={() =>handleInfoClick(salary)}
                    variant="outline"> Inspecter</Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  Aucun salaire trouvé pour cet enseignant.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="w-full flex justify-center border-t items-center bg-gray-50 py-4">
          <Pagination>
            <PaginationContent>
              <PaginationPrevious
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              />
              <PaginationItem>
                <PaginationLink
                  isActive={currentPage === 1}
                  onClick={() => handlePageChange(1)}
                >
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationEllipsis />
              <PaginationItem>
                <PaginationLink
                  isActive={currentPage === totalPages}
                  onClick={() => handlePageChange(totalPages)}
                >
                  {totalPages}
                </PaginationLink>
              </PaginationItem>
              <PaginationNext
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              />
            </PaginationContent>
          </Pagination>
        </div>
      </div>
      <DeleteSalaryConfirmationDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        selectedSalaries={salariesToDelete.map((id) =>
          data.find((salary) => salary._id === id)
        )}
      />
      <Payslip 
      isOpen={isInfoDialogOpen}
      onClose={() => setIsInfoDialogOpen(false)}
      salaryId={selectedSalary?._id}
      />
    </div>
  );
};

export default SalaryList;
