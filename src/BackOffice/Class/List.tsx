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
import { Link, useNavigate } from "react-router-dom";
import { CalendarFold, EllipsisVertical, Eye, UsersRound } from "lucide-react";

const ClassList = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isCollapsed, setIsCollapsed] = React.useState(true);
  const itemsPerPage = 10;
  const [selectedClasses, setSelectedClasses] = React.useState<string[]>([]); // track selected students
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isDeleteButtonVisible, setIsDeleteButtonVisible] = React.useState(false);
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
  const { data: formations, isLoading: isLoadingFormations } = useFormations();
  const formationMap = {};
  if (formations && Array.isArray(formations)) {
    formations.forEach((formation) => {
      formationMap[formation._id] = formation.name;
    });
  }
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

  const handleApplyFilters = (appliedFilters: Partial<typeof filters>) => {
    setFilters((prevFilters) => ({ ...prevFilters, ...appliedFilters }));
    setCurrentPage(1);
  };

  console.log("filters", filters);
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "long",
      year: "numeric",
    };
    return new Intl.DateTimeFormat("fr-FR", options).format(date);
  };

  const handleClasseSelect = (classesId: string) => {
    setSelectedClasses((prevSelected) => {
      const newSelected = prevSelected.includes(classesId)
        ? prevSelected.filter((id) => id !== classesId)
        : [...prevSelected, classesId];

      // Afficher ou masquer le bouton de suppression
      setIsDeleteButtonVisible(newSelected.length > 0);

      return newSelected;
    });
  };

  const handleSelectAll = () => {
    if (selectedClasses.length === paginatedData?.length) {
      setSelectedClasses([]);
    } else {
      const allClassesIds = paginatedData?.map((classe) => classe._id);
      setSelectedClasses(allClassesIds || []);
    }
  };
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

  // const { mutate: deleteClass, isLoading: isDeleting } = useDeleteClass();
  // const handleDelete = () => {
  //   if (selectedClasses.length === 0) {
  //     alert("Aucune classe sélectionnée !");
  //     return;
  //   }

  //   const confirmDelete = window.confirm(
  //     "Êtes-vous sûr de vouloir supprimer les classes sélectionnées ?"
  //   );
  //   if (confirmDelete) {
  //     Promise.all(
  //       selectedClasses.map((classId) =>
  //         new Promise((resolve, reject) => {
  //           deleteClass(classId, {
  //             onSuccess: resolve,
  //             onError: reject,
  //           });
  //         })
  //       )
  //     )
  //       .then(() => {
  //         toast.success("Toutes les classes ont été supprimées avec succès !");
  //         setSelectedClasses([]);
  //       })
  //       .catch((error) => {
  //         console.error("Erreur lors de la suppression des classes :", error);
  //         toast.error("Une ou plusieurs erreurs sont survenues lors de la suppression.");
  //       });
  //   }
  // };
  
  const handleViewDetails = (ClasseId) => {
    navigate(`/Classe/details/${ClasseId}`); // Redirect to the details page with userId
  };

  const paginatedDataWithNumbers = calculateClassNumbers(paginatedData);
  return (
    <div className="mx-auto mb-12 px-6 bg-white rounded-lg shadow-lg max-w-7xl">
      <div className="text-center text-xl font-semibold">
        Liste des Classes
      </div>

      <div className="mb-2 justify-between gap-x-20 flex">
        <input
          type="text"
          placeholder="Rechercher..."
          className="border p-2 rounded"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Link to="/Classe/Ajouter">
          <Button className="w-56" >Ajouter un classe</Button>
        </Link>
        <Button
          onClick={() => setIsCollapsed((prev) => !prev)}
          className="w-1/6"
        >
          {isCollapsed ? "Afficher les filtres" : "Masquer les filtres"}
        </Button>
        <Button
          // onClick={handleDelete}
          // disabled={isDeleting}
          className="w-56"
          style={{ display: isDeleteButtonVisible ? "block" : "none" }}
        >
          Supprimer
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
                        <span>Voir detail de classe</span>
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />

                      <DropdownMenuItem>
                        <UsersRound />
                        <span>Voir les etudent </span>
                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />

                      <DropdownMenuItem>
                        <CalendarFold />
                        <span>Voir l'emploi </span>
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

    </div>
  );
};

export default ClassList;
