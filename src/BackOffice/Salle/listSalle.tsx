import * as React from "react";
import {
  Plus,
  Trash,
  Filter,
  ChevronDown,
  EllipsisVertical,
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
} from "@/components/ui/pagination";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import FilterHeader from "./Components/FilterHeader";
import { useFetchSalles } from "@/hooks/useSalle";
import { useDeleteSalle } from "@/Services/Salle/salleService";
import useDebounce from "@/hooks/useDebounce";
import { useNavigate } from "react-router-dom";
import EditSalle from "./EditSalle"; // Import EditSalle component
import toast from "react-hot-toast";
import useUpdatedSalle from "@/Services/Salle/salleService"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const SalleList = () => {
  const navigate = useNavigate();
  const [editingSalle, setEditingSalle] = React.useState<null | { id: string; nameSalle: string }>(null);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isCollapsed, setIsCollapsed] = React.useState(true);
  const itemsPerPage = 10;
  const [selectedSalles, setSelectedSalles] = React.useState<string[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filters, setFilters] = React.useState({
    nameSalle: "",
    dateCreated: "",
    sortBy: "",
  });

  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const { data, error, isLoading } = useFetchSalles({
    ...filters,
    nameSalle: debouncedSearchQuery,
  });
  const filteredData = data?.filter((salle) => {
    const isNameMatch = salle?.nameSalle?.toLowerCase().includes(debouncedSearchQuery.toLowerCase());
    const isDateMatch = filters.dateCreated
      ? new Date(salle.dateCreated).toLocaleDateString() === new Date(filters.dateCreated).toLocaleDateString()
      : true;

    return isNameMatch && isDateMatch;
  }) || [];

  /*const filteredData = data?.filter((salle) =>
    salle?.nameSalle?.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
  ) || [];*/

  const { mutateAsync: deleteSalle } = useDeleteSalle();
  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleApplyFilters = (appliedFilters: Partial<typeof filters>) => {
    setFilters((prevFilters) => ({ ...prevFilters, ...appliedFilters }));
    setCurrentPage(1);
  };

  const handleSalleSelect = (salleId: string) => {
    setSelectedSalles((prevSelected) => {
      if (prevSelected.includes(salleId)) {
        return prevSelected.filter((id) => id !== salleId);
      } else {
        return [...prevSelected, salleId];
      }
    });
  };

  const handleSelectAll = () => {
    if (selectedSalles.length === paginatedData?.length) {
      setSelectedSalles([]);
    } else {
      const allSalleIds = paginatedData?.map((salle) => salle._id);
      setSelectedSalles(allSalleIds || []);
    }
  };

  const handleEdit = (salle: { id: string; nameSalle: string }) => {
    setEditingSalle(salle);
  };

  const handleCancelEdit = () => {
    setEditingSalle(null);
  };

  const handleDelete = async () => {
    if (selectedSalles.length === 0) {
      toast.error("Aucune salle sélectionnée pour suppression.");
      return;
    }

    const confirmDelete = window.confirm(
      `Voulez-vous vraiment supprimer ${selectedSalles.length} salle(s) ?`
    );

    if (confirmDelete) {
      try {
        await Promise.all(
          selectedSalles.map((salleId) =>
            deleteSalle(salleId).catch((error) => {
              console.error(`Error deleting salle with ID ${salleId}:`, error);
            })
          )
        );

        toast.success("Salle(s) supprimée(s) avec succès.");
        setSelectedSalles([]);
        setCurrentPage(1);
      } catch (error) {
        toast.error("Erreur lors de la suppression des salles.");
        console.error("Error deleting salles:", error);
      }
    }
  };

  if (isLoading) return <div>Loading salles...</div>;
  if (error) return <div>Error fetching salles</div>;

  return (
    <div className="mx-auto mb-12 px-6 bg-white max-w-7xl">
      <div className="text-center mb-4 text-xl font-semibold">Liste des Salles</div>

      <div className="mb-4 flex items-center justify-between gap-4 rounded-lg shadow-md p-2">
        <input
          type="text"
          placeholder="Rechercher par nom..."
          className="flex-1 w-2/5 border p-2 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        
        {selectedSalles.length > 0 && (
          <div className="flex gap-2">
            <Button
              onClick={handleDelete}
              className="flex items-center justify-center px-4 py-2 rounded-md bg-red-600 text-white shadow hover:bg-red-700"
            >
              <Trash />
              <span>Supprimer</span>
            </Button>
          </div>
        )}

        <Button
          onClick={() => navigate(`/Salles/addSalle`)}
          className="w-1/5 flex items-center justify-center px-4 py-2 rounded-md bg-blue-600 text-white shadow hover:bg-blue-700"
        >
          <Plus />
          <span>Ajouter une Salle</span>
        </Button>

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
          />
        </Button>
      </div>

      <FilterHeader
        filters={filters}
        onApplyFilters={handleApplyFilters}
        isCollapsed={isCollapsed}
      />

      {editingSalle && (
        <EditSalle
          salle={editingSalle}
          onCancel={handleCancelEdit}
          onSave={(useUpdatedSalle) => {
            setEditingSalle(null);
            toast.success("Salle modifiée avec succès");
          }}
        />
      )}

      <Table>
        <thead>
          <TableRow>
            <TableHead>
              <Checkbox
                checked={selectedSalles.length === paginatedData?.length}
                onCheckedChange={handleSelectAll}
                id="select-all"
              />
            </TableHead>
            <TableHead>Nom de la Salle</TableHead>
            <TableHead>Date de Création</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </thead>

        <TableBody>
          {paginatedData?.map((salle) => (
            <TableRow key={salle._id}>
              <TableCell>
                <Checkbox
                  checked={selectedSalles.includes(salle._id)}
                  onCheckedChange={() => handleSalleSelect(salle._id)}
                  id={`select-salle-${salle._id}`}
                />
              </TableCell>
              <TableCell>{salle.nameSalle}</TableCell>
              <TableCell>{new Date(salle.dateCreated).toLocaleDateString()}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                      {" "}
                      Options <EllipsisVertical />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => handleEdit(salle)}>
                      Modifier
                    </DropdownMenuItem>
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
            {Array.from({ length: totalPages }).map((_, idx) => (
              <PaginationItem key={idx}>
                <PaginationLink
                  isActive={currentPage === idx + 1}
                  onClick={() => handlePageChange(idx + 1)}
                >
                  {idx + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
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

export default SalleList;
