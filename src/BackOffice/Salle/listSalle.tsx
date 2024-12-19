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
} from "@/components/ui/pagination";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { useFetchSalles } from "@/hooks/useSalle";
import { Checkbox } from "@/components/ui/checkbox";
import useDebounce from "@/hooks/useDebounce";
import { Button } from "@/components/ui/button";
import { MoreVertical } from "lucide-react"; // For dropdown icon
import FilterHeader from "./Components/FilterHeader";

const SalleList = () => {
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
  const totalPages = Math.ceil(data?.length / itemsPerPage) || 1;

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const paginatedData = data?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (isLoading) return <div>Loading salles...</div>;
  if (error) return <div>Error fetching salles</div>;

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

  const handleEdit = (salle: any) => {
    console.log("Edit Salle:", salle);
  };

  const handleDelete = (id: string) => {
    console.log("Delete Salle ID:", id);
  };

  return (
    <div className="mx-auto mb-12 px-6 bg-white rounded-lg shadow-lg max-w-7xl">
      <div className="text-center text-xl font-semibold">Liste des Salles</div>

      <div className="mb-4 flex justify-between items-center">
        <input
          type="text"
          placeholder="Rechercher..."
          className="border p-2 rounded flex-1 mr-4"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Button className="w-1/6 mr-4">Ajouter une Salle</Button>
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
                {/* Dropdown Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-5 h-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent side="left">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleEdit(salle)}>
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDelete(salle._id)}>
                      Delete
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
