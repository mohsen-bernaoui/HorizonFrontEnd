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
import { useFetchTeachers } from "@/hooks/useTeacher";
import { Checkbox } from "@/components/ui/checkbox";
import useDebounce from "@/hooks/useDebounce"; // Import the useDebounce hook
import { Button } from "@/components/ui/button";
import FilterHeader from "../Student/Components/FilterHeader";
import { useNavigate } from "react-router-dom";
import {
  CreditCard,
  User,
  EllipsisVertical,
  ClipboardList,
  FolderOpen,
  CalendarX,
  Star,
  FileText,
  Award,
  FileStack,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


const teacherList = () => {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isCollapsed, setIsCollapsed] = React.useState(true);
  const itemsPerPage = 10;
  const [selectedteachers, setSelectedTeachers] = React.useState<string[]>([]); // track selected teachers
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filters, setFilters] = React.useState({
    query: "",
    state: "",
    formation: "",
    classId: "",
    sortBy: "",
  });

  const navigate = useNavigate();

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data, error, isLoading } = useFetchTeachers({
    ...filters,
    query: debouncedSearchQuery,
  });
  const totalPages = Math.ceil(data?.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const paginatedData = data?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (isLoading) return <div>Recherche d'enseignant...</div>;
  if (error) return <div>Erreur lors de la recherche d'enseignants</div>;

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

  const handleTeacherSelect = (teacherId: string) => {
    setSelectedTeachers((prevSelected) => {
      if (prevSelected.includes(teacherId)) {
        return prevSelected.filter((id) => id !== teacherId);
      } else {
        return [...prevSelected, teacherId];
      }
    });
  };

  const handleSelectAll = () => {
    if (selectedteachers.length === paginatedData?.length) {
      setSelectedTeachers([]);
    } else {
      const allteacherIds = paginatedData?.map((teacher) => teacher._id);
      setSelectedTeachers(allteacherIds || []);
    }
  };
  const redirectToAddTeacher = () => {
    navigate('/Enseignant/Ajouter');
  };

  const handleViewDetails = (userId) => {
    navigate(`/Enseignant/details/${userId}`); // Redirect to the details page with userId
  };


  return (
    <div className="mx-auto mb-12 px-6 bg-white rounded-lg shadow-lg max-w-7xl">
      <div className="text-center text-xl font-semibold">
        Liste des enseignants
      </div>

      <div className="mb-2 justify-between gap-x-20 flex">
        <input
          type="text"
          placeholder="Rechercher..."
          className="border p-2 rounded"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Button className="w-1/6" onClick={redirectToAddTeacher}>Ajouter un Enseignant</Button>
        <Button
          onClick={() => setIsCollapsed((prev) => !prev)}
          className="w-1/6"
        >
          {isCollapsed ? "Afficher les filtres" : "Masquer les filtres"}
        </Button>
      </div>
      <FilterHeader
        filters={filters}
        onApplyFilters={handleApplyFilters}
        isCollapsed={isCollapsed}
      />
      <Table>
        <thead>
          <TableRow>
            <TableHead>
              <Checkbox
                checked={selectedteachers.length === paginatedData?.length}
                onCheckedChange={handleSelectAll}
                id="select-all"
              />
            </TableHead>
            <TableHead>Nom</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Formation</TableHead>
            <TableHead>Date d'Embauche</TableHead>
          </TableRow>
        </thead>

        {/* Table Body */}
        <TableBody>
          {paginatedData?.map((teacher) => (
            <TableRow key={teacher._id}>
              <TableCell>
                <Checkbox
                  checked={selectedteachers.includes(teacher._id)}
                  onCheckedChange={() => handleTeacherSelect(teacher._id)}
                  id={`select-teacher-${teacher._id}`}
                />
              </TableCell>
              <TableCell>
                {teacher?.personalInfo?.firstName}{" "}
                {teacher?.personalInfo?.lastName}
              </TableCell>
              <TableCell>{teacher?.personalInfo?.email}</TableCell>
              <TableCell>
        {/* Display all formations assigned to the teacher */}
        {teacher?.employmentInfo?.formation && teacher?.employmentInfo?.formation.length > 0
          ? teacher?.employmentInfo?.formation.map((formation) => formation.name).join(", ")
          : "Aucune formation"}
      </TableCell>
              <TableCell>
                {formatDate(teacher?.employmentInfo?.hireDate)}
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
                    <DropdownMenuLabel>
                      {teacher?.personalInfo?.firstName}{" "}
                      {teacher?.personalInfo?.lastName}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem onClick={() => handleViewDetails(teacher._id)}>
                        <User />
                        <span>Information Personnelles</span>
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />

                      <DropdownMenuItem>
                        <CreditCard />
                        <span>Salaire</span>
                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />

                      <DropdownMenuItem>
                        <ClipboardList />
                        <span>Détails Enseignant</span>
                        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuSeparator />

                      <DropdownMenuItem>
                        <FileStack />
                        <span>Documents</span>
                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                      </DropdownMenuItem>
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

export default teacherList;
