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
import { useFetchClasses } from "@/hooks/useClasse";
import { Checkbox } from "@/components/ui/checkbox";
import useDebounce from "@/hooks/useDebounce"; // Import the useDebounce hook
import { Button } from "@/components/ui/button";
import FilterHeader from "./Components/FilterHeader";
import { useFormations } from "@/hooks/useFormation";
import { useDeleteClass } from "@/hooks/useClasse";
import {  useNavigate } from "react-router-dom";
import { Archive, CalendarFold, ChevronDown, EllipsisVertical, Eye, Filter, UserPlus, UsersRound, UserX ,Award,NotebookPen,CalendarX} from "lucide-react";
import DeleteConfirmationDialog from "./Components/DeleteConfirmationDialog";

const ClassList = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isCollapsed, setIsCollapsed] = React.useState(true);
  const itemsPerPage = 5;
  const [selectedClasses, setSelectedClasses] = React.useState<string[]>([]); // track selected students
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isDialogOpen, setIsDialogOpen] = React.useState(false); // State for dialog visibility
  const [ClasseToDelete, setclasseToDelete] = React.useState([]);
  const { mutate: deleteclasse } = useDeleteClass();
  const [filters, setFilters] = React.useState({
    query: "",
    level: "",
    formation: "",
  });

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data, error, isLoading } = useFetchClasses({
    ...filters,
    query: debouncedSearchQuery,
  });
  //partie pour formation par non 
  const { data: formations, isLoading: isLoadingFormations } = useFormations();
  const formationMap = {};
  if (formations && Array.isArray(formations)) {
    formations.forEach((formation) => {
      formationMap[formation._id] = formation.name;
    });
  }
  //partie pagination
  const totalPages = Math.ceil(data?.length / itemsPerPage);
  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };
  const paginatedData = data?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (isLoading) return <div>Loading classes...</div>;
  if (error) return <div>Error fetching classes</div>;
//partie filtre
  const handleApplyFilters = (appliedFilters: Partial<typeof filters>) => {
    setFilters((prevFilters) => ({ ...prevFilters, ...appliedFilters }));
    setCurrentPage(1);
  };

  console.log("filters", filters);

//prtie pour le selection de tableau 
  const handleClasseSelect = (classesId: string) => {
    setSelectedClasses((prevSelected) => {
      if (prevSelected.includes(classesId)) {
        return prevSelected.filter((id) => id !== classesId);
      } else {
        return [...prevSelected, classesId];
      }
    });
    console.log("slected", selectedStudents);
  };

  const handleSelectAll = () => {
    if (selectedClasses.length === paginatedData?.length) {
      setSelectedClasses([]);
    } else {
      const allClassesIds = paginatedData?.map((classe) => classe._id);
      setSelectedClasses(allClassesIds || []);
    }
  };
  //partie pour ajouter un non 
  const calculateClassNumbers = (classes, formationMap) => {
    const groupedClasses = {};

    // Regrouper les classes par level + formationId
    classes.forEach((classe) => {
      const key = `${classe.level}-${classe.formationId}`;
      if (!groupedClasses[key]) {
        groupedClasses[key] = [];
      }
      groupedClasses[key].push(classe);
    });

    // Assigner un numéro séquentiel à chaque classe dans chaque groupe
    Object.keys(groupedClasses).forEach((key) => {
      groupedClasses[key].forEach((classe, index) => {
        classe.classNumber = index + 1; // Numérotation commence à 1
      });
    });

    return classes;
  };
//partie pour le supprission 
  const handleDeleteClick = () => {
    setclasseToDelete(selectedClasses);
    setIsDialogOpen(true);
  };
  const handleConfirmDelete = async () => {
    try {
      for (const classeId of ClasseToDelete) {
        console.log("idsss", classeId)
        await deleteclasse(classeId);
      }
      setSelectedClasses([]);
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error deleting students:", error);
    }
  };
////partie navigation pour le view 
  const handleViewDetails = (ClasseId) => {
    navigate(`/Classe/details/${ClasseId}`); // Redirect to the details page with userId
  };
  const handleViewEtudent = (ClasseId) => {
    navigate(`/Classe/details/${ClasseId}?action=etudentaffecté`); // Redirect to the details page with userId
  };
  const handleViewEmploi = (ClasseId) => {
    navigate(`/Classe/details/${ClasseId}?action=emploidutemps`); // Redirect to the details page with userId
  };
  const handleViewDiplome = (ClassId) => {
    navigate(`/Diplomes/Ajouter/${ClassId}`);
  };
  const handleAddGrades = (ClassId) => {
    navigate(`/Notes/Ajouter/${ClassId}`);
  };
  const handleAddAbsences = (ClassId) => {
    navigate(`/Absence/Ajouter/${ClassId}`);
  };
  const paginatedDataWithNumbers = calculateClassNumbers(paginatedData);
  return (
    <div className="mx-auto mb-12 px-6 bg-white  max-w-7xl">
      <div className="text-center mb-4 text-xl font-semibold">
        Liste des Classes
      </div>

      <div className="mb-4 flex items-center justify-between gap-4 rounded-lg shadow-md p-2">
        <input
          type="text"
          placeholder="Rechercher..."
          className="flex-1 w-2/5 border p-2 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        
          <Button 
           onClick={() => navigate(`/Classe/Ajouter`)}
           className="w-1/5 flex items-center justify-center px-4 py-2 rounded-md bg-blue-600 text-white shadow hover:bg-blue-700" >
           
            <UserPlus />
            <span>Ajouter un Classe</span>

          </Button>
 
        {selectedClasses.length > 0 && (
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
                checked={selectedClasses.length === paginatedData?.length}
                onCheckedChange={handleSelectAll}
                id="select-all"
              />
            </TableHead>
            <TableHead>level</TableHead>
            <TableHead>formation</TableHead>
            <TableHead>Nom de classe</TableHead>
            <TableHead>Nombre d'élèves</TableHead>

            <TableHead></TableHead>
          </TableRow>
        </thead>

        {/* Table Body */}
        <TableBody>
          {paginatedData?.map((classe, index) => {
            const classeWithNumbers = paginatedDataWithNumbers?.[index];

            return (
              <TableRow key={classe._id}>
                <TableCell>
                  <Checkbox
                    checked={selectedClasses.includes(classe._id)}
                    onCheckedChange={() => handleClasseSelect(classe._id)}
                    id={`select-classe-${classe._id}`}
                  />
                </TableCell>
                <TableCell>{classe.level}</TableCell>
                <TableCell>{formationMap[classe.formationId] || "Non défini"}</TableCell>
                <TableCell>
                  {classeWithNumbers
                    ? `${classe.level} ${formationMap[classe.formationId] || "Non défini"} ${classeWithNumbers.classNumber}`
                    : "Non défini"}
                </TableCell>
                <TableCell>{classe.students?.length || 0}</TableCell>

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
                        {classeWithNumbers
                          ? `${classe.level} ${formationMap[classe.formationId] || "Non défini"} ${classeWithNumbers.classNumber}`
                          : "Non défini"}
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuGroup>
                        <DropdownMenuItem onClick={() => handleViewDetails(classe._id)}>
                          <Eye />
                          <span> Detail de classe</span>
                          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />

                        <DropdownMenuItem  onClick={() => handleViewEtudent(classe._id)}>
                          <UsersRound />
                          <span> Les etudent affecté </span>
                          <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />

                        <DropdownMenuItem onClick={() => handleViewEmploi(classe._id)}>
                          <CalendarFold />
                          <span> L'emploi du temps </span>
                          <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleAddAbsences(classe._id)}>
                          <CalendarX />
                          <span> Absences </span>
                          <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />

                        <DropdownMenuItem onClick={() => handleAddGrades(classe._id)}>
                          <NotebookPen />
                          <span> Les notes </span>
                          <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleViewDiplome(classe._id)}>
                          <Award />
                          <span> Remise du Diplome </span>
                          <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />

                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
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
      <DeleteConfirmationDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        selectedClasses={ClasseToDelete.map((id) => {
          const classe = data.find((classe) => classe._id === id);
          return {
            _id: classe?._id,
            level: classe?.level,
            formationName: formationMap[classe?.formationId] || "Non défini",
          };
        })}
      />
    </div>
  );
};

export default ClassList;
