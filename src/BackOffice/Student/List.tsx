import * as React from "react";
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
  Filter,
  ChevronDown,
  UserX,
  Archive,
  UserPlus,
} from "lucide-react";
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
import { useDeleteStudent, useFetchStudents } from "@/hooks/useStudent";
import { Checkbox } from "@/components/ui/checkbox";
import useDebounce from "@/hooks/useDebounce"; // Import the useDebounce hook
import { Button } from "@/components/ui/button";
import FilterHeader from "./Components/FilterHeader";
import { useNavigate } from "react-router-dom";
import DeleteConfirmationDialog from "./Components/DeleteConfirmationModal";

const StudentList = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isCollapsed, setIsCollapsed] = React.useState(true);
  const itemsPerPage = 10;
  const [selectedStudents, setSelectedStudents] = React.useState<string[]>([]); 
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filters, setFilters] = React.useState({
    query: "",
    state: "",
    formation: "",
    classId: "",
    sortBy: "",
  });
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [studentsToDelete, setStudentsToDelete] = React.useState([]);

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data, error, isLoading } = useFetchStudents({
    ...filters,
    query: debouncedSearchQuery,
  });
  const totalPages = Math.ceil(data?.length / itemsPerPage);

  const { mutate: deleteStudent } = useDeleteStudent();
  
  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const paginatedData = data?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (isLoading) return <div>Loading students...</div>;
  if (error) return <div>Error fetching students</div>;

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

  const handleStudentSelect = (studentId: string) => {
    setSelectedStudents((prevSelected) => {
      if (prevSelected.includes(studentId)) {
        return prevSelected.filter((id) => id !== studentId);
      } else {
        return [...prevSelected, studentId];
      }
    });
    console.log("slected", selectedStudents);
  };

  const handleSelectAll = () => {
    if (selectedStudents.length === paginatedData?.length) {
      setSelectedStudents([]);
    } else {
      const allStudentIds = paginatedData?.map((student) => student._id);
      setSelectedStudents(allStudentIds || []);
    }
  };

  const handleViewDetails = (userId) => {
    navigate(`/Etudiants/details/${userId}`); 
  };

  const handleDeleteClick = () => {
    setStudentsToDelete(selectedStudents);
    setIsDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      for (const studentId of studentsToDelete) {
        console.log("idsss", studentId)
        await deleteStudent(studentId); 
      }
      setSelectedStudents([]); 
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error deleting students:", error);
    }
  };
  return (
    <div className="mx-auto mb-12 px-6 bg-white  max-w-7xl">
      <div className="text-center mb-4 text-xl font-semibold">
        Liste des étudiants
      </div>

      <div className="mb-4 flex items-center justify-between gap-4 rounded-lg shadow-md p-2">
        {/* Search Input */}
        <input
          type="text"
          placeholder="Rechercher..."
          className="flex-1 w-2/5 border p-2 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        {/* Add Student Button */}
        <Button
          onClick={() => navigate(`/Etudiants/Ajouter`)}
          className="w-1/5 flex items-center justify-center px-4 py-2 rounded-md bg-blue-600 text-white shadow hover:bg-blue-700"
        >
          <UserPlus />
          <span>Ajouter un Étudiant</span>
        </Button>

        {selectedStudents.length > 0 && (
          <div className="flex gap-2">
            {/* Delete Button */}
            <Button
              onClick={handleDeleteClick}
              className="flex items-center justify-center px-4 py-2 rounded-md bg-red-600 text-white shadow hover:bg-red-700"
            >
              <UserX />
              <span>Supprimer</span>
            </Button>

            {/* Archive Button */}
            <Button
              onClick={() => {
                // Add archive logic here
                console.log("Archive students:", selectedStudents);
              }}
              className="flex items-center justify-center px-4 py-2 rounded-md bg-yellow-500 text-white shadow hover:bg-yellow-600"
            >
              <Archive />
              <span>Archiver</span>
            </Button>
          </div>
        )}
        {/* Filters Button */}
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
          {/* Lucide ChevronDown Icon */}
        </Button>
      </div>

      {/* Filters Section */}
      <FilterHeader
        filters={filters}
        onApplyFilters={handleApplyFilters}
        isCollapsed={isCollapsed}
      />
      <div className=" rounded-lg shadow-lg">
      <Table>
        <thead>
          <TableRow>
            <TableHead>
              <Checkbox
                checked={selectedStudents.length === paginatedData?.length}
                onCheckedChange={handleSelectAll}
                id="select-all"
              />
            </TableHead>
            <TableHead>Nom</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Class</TableHead>
            <TableHead>Date de registration</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </thead>

        {/* Table Body */}
        <TableBody>
          {paginatedData?.map((student) => (
            <TableRow key={student._id}>
              <TableCell>
                <Checkbox
                  checked={selectedStudents.includes(student._id)}
                  onCheckedChange={() => handleStudentSelect(student._id)}
                  id={`select-student-${student._id}`}
                />
              </TableCell>
              <TableCell>
                {student?.personalInfo?.firstName}{" "}
                {student?.personalInfo?.lastName}
              </TableCell>
              <TableCell>{student?.personalInfo?.email}</TableCell>
              <TableCell>{student?.enrollmentInfo?.classId?.level}</TableCell>
              <TableCell>
                {formatDate(student?.enrollmentInfo?.registrationDate)}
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
                      {student?.personalInfo?.firstName}{" "}
                      {student?.personalInfo?.lastName}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem
                        onClick={() => handleViewDetails(student._id)}
                      >
                        <User />
                        <span>Information Personnelles</span>
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />

                      <DropdownMenuItem>
                        <CreditCard />
                        <span>Facturation</span>
                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />

                      <DropdownMenuItem>
                        <ClipboardList />
                        <span>Inscription</span>
                        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />

                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger>
                          <FolderOpen />
                          <span>Dossier académique</span>
                        </DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
                          <DropdownMenuSubContent>
                            <DropdownMenuItem
                            onClick={() => navigate(`/Etudiants/Absence/${student._id}`)}
                            >
                              <CalendarX />
                              <span>Absences</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                            onClick={() => navigate(`/Etudiants/Notes/${student._id}`)}
                            >
                              <Star />
                              <span>Notes</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText />
                              <span>Bulletins</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                            onClick={() => navigate(`/Etudiants/Diplomes/${student._id}`)}
                            >
                              <Award />
                              <span>Diplômes</span>
                            </DropdownMenuItem>
                          </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                      </DropdownMenuSub>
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
      
      <DeleteConfirmationDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        selectedStudents={studentsToDelete.map((id) =>
          data.find((student) => student._id === id)
        )}
      />
    </div>
  );
};

export default StudentList;
