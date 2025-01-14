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
import { useDeleteTeacher, useFetchTeachers } from "@/hooks/useTeacher";
import { Checkbox } from "@/components/ui/checkbox";
import useDebounce from "@/hooks/useDebounce"; // Import the useDebounce hook
import { Button } from "@/components/ui/button";
import FilterHeader from "./Components/FilterHeader";
import { useNavigate } from "react-router-dom";
import {
  CreditCard,
  User,
  EllipsisVertical,
  ClipboardList,
  FileStack,
  UserPlus,
  UserX,
  Archive,
  ChevronDown,
  Filter,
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
import DeleteConfirmationDialog from "./Components/DeleteConfirmationModal";

const teacherList = () => {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isCollapsed, setIsCollapsed] = React.useState(true);
  const itemsPerPage = 10;
  const [selectedteachers, setSelectedTeachers] = React.useState<string[]>([]); 
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filters, setFilters] = React.useState({
    query: "",
    state: "",
    formation: "",
    course: "",
    sortBy: "",
  });
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [teachersToDelete, setTeachersToDelete] = React.useState([]);

  const navigate = useNavigate();

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data, error, isLoading } = useFetchTeachers({
    ...filters,
    query: debouncedSearchQuery,
  });
  const totalPages = Math.ceil(data?.length / itemsPerPage);

    const { mutate: deleteTeacher } = useDeleteTeacher();
  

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
    navigate("/Enseignant/Ajouter");
  };

  const handleViewDetails = (userId) => {
    navigate(`/Enseignant/details/${userId}`);
  };
  const handleViewSalary = (teacherId) => {
    navigate(`/Enseignant/details/${teacherId}?action=salary`);
  };

  const handleDeleteClick = () => {
    setTeachersToDelete(selectedteachers);
    setIsDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      for (const teacherId of selectedteachers) {
        
        await deleteTeacher(teacherId); 
      }
      setTeachersToDelete([]); 
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error deleting teachers:", error);
    }
  };


  return (
    <div className="mx-auto mb-12 py-4 px-6 bg-white rounded-md max-w-7xl">
      <div className="text-center mb-4 text-xl font-semibold">
        Liste des enseignants
      </div>

      <div className="mb-4 flex items-center justify-between gap-4 rounded-lg shadow-md p-2 border">
        <input
          type="text"
          placeholder="Rechercher..."
          className="flex-1 w-2/5 border p-2 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Button
          className="w-1/5 flex items-center justify-center px-4 py-2 rounded-md bg-blue-600 text-white shadow hover:bg-blue-700"
          onClick={redirectToAddTeacher}
        >
          <UserPlus />
          <span>Ajouter un Enseignant</span>
        </Button>

        {selectedteachers.length > 0 && (
          <div className="flex gap-2">
            <Button
            onClick={handleDeleteClick}
              className="flex items-center justify-center px-4 py-2 rounded-md bg-red-600 text-white shadow hover:bg-red-700"
            >
              <UserX />
              <span>Supprimer</span>
            </Button>

            <Button
              onClick={() => {
                console.log("Archive students:", selectedteachers);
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
          className="w-1/8 flex items-center justify-center px-4 py-2 rounded-md bg-gray-200 text-gray-700 shadow hover:bg-gray-300"
        >
          <Filter />
          Filters
          <ChevronDown
            className={` transition-transform ${
              isCollapsed ? "rotate-180" : ""
            }`}
          />{" "}
        </Button>
      </div>
      <FilterHeader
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
                checked={selectedteachers.length === paginatedData?.length}
                onCheckedChange={handleSelectAll}
                id="select-all"
              />
            </TableHead>
            <TableHead>Nom</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Formation</TableHead>
            <TableHead>Matiere</TableHead>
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
              <TableCell>{teacher?.employmentInfo?.formation.name}</TableCell>
              <TableCell>{teacher?.employmentInfo?.course?.name}</TableCell>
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
                      <DropdownMenuItem
                        onClick={() => handleViewDetails(teacher._id)}
                      >
                        <User />
                        <span>Information Personnelles</span>
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />

                      <DropdownMenuItem
                        onClick={() => handleViewSalary(teacher._id)}
                      >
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
      <div className="w-full flex justify-center items-center bg-gray-50 py-4 border-t">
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
      <DeleteConfirmationDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        selectedTeachers={teachersToDelete.map((id) =>
          data.find((teacher) => teacher._id === id)
        )}
      />
    </div>
  );
};

export default teacherList;
