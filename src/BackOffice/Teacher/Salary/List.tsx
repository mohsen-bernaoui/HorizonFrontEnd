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
import {
  CreditCard,
  User,
  EllipsisVertical,
  ClipboardList,
  FileStack,
  UserPlus,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import SalaryFilterHeader from "./Components/SalaryFilterHeader";
import { useFetchSalariesByTeacher } from "@/hooks/useSalary";
import AddSalaryModal from "./Add";

const SalaryList = () => {
  const { userId } = useParams();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isCollapsed, setIsCollapsed] = React.useState(true);
  const itemsPerPage = 6;
  const [selectedSalaries, setSelectedSalaries] = React.useState<string[]>([]);
  const [filters, setFilters] = React.useState({
    year: [],
    month: [],
    paymentMethod: [],
    isPaid: false,
  });

  const navigate = useNavigate();

  const { data, error, isLoading } = useFetchSalariesByTeacher(userId);
  const totalPages = Math.ceil(data?.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const paginatedData = data?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (isLoading) return <div>Recherche des salaires...</div>;
  if (error) return <div>Erreur lors de la recherche des salaires</div>;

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

  const handleTeacherSelect = (salaryId: string) => {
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
  function formatDateToMonthYear(date) {
    const options = { year: "numeric", month: "long" };
    let formattedDate = new Date(date).toLocaleDateString("fr-FR", options);
    formattedDate =
      formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
    return formattedDate.replace(" ", ", ");
  }
  return (
    <div className="mx-auto mb-12 px-6 bg-white rounded-lg shadow-lg max-w-7xl">
      <div className="text-center text-xl font-semibold">
        Liste des salaires
      </div>
      <div className="mb-2 justify-between gap-x-20 flex">
        <AddSalaryModal />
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
          {paginatedData?.map((salary) => (
            <TableRow key={salary._id}>
              <TableCell>
                <Checkbox
                  checked={selectedSalaries.includes(salary._id)}
                  onCheckedChange={() => handleTeacherSelect(salary._id)}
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
                    salary?.paid === "true"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {salary?.paid === "true" ? "Payé" : "Non Payé"}
                </span>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                      {" "}
                      Options <EllipsisVertical />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>Gérer la salaire</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        <User />
                        <span>Modifier</span>
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />

                      <DropdownMenuItem>
                        <CreditCard />
                        <span>Supprimer</span>
                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />

                      <DropdownMenuItem>
                        <ClipboardList />
                        <span>Archiver</span>
                        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuSeparator />
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="w-full flex justify-center items-center bg-gray-50 py-4">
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
  );
};

export default SalaryList;
