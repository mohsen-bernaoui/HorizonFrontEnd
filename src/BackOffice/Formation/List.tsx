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
import { useFormations, useDeleteFormation } from "@/hooks/useFormation";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import useDebounce from "@/hooks/useDebounce";
import { useNavigate } from "react-router-dom";
import { EditOne,Eye } from "@mynaui/icons-react";
import { Tooltip,TooltipTrigger,TooltipContent } from "@/components/ui/tooltip";


const FormationList = () => {
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate("/Formations/Ajouter");
  };

  const [currentPage, setCurrentPage] = React.useState(1);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedFormations, setSelectedFormations] = React.useState<string[]>(
    []
  );
  const itemsPerPage = 10;

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data: formations, error, isLoading } = useFormations();
  const { mutate: deleteFormation, isLoading: isDeleting } = useDeleteFormation();

  const filteredData = formations?.filter((formation) =>
    formation.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
  );

  const totalPages = Math.ceil((filteredData?.length || 0) / itemsPerPage);

  const paginatedData = filteredData?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleFormationSelect = (formationId: string) => {
    setSelectedFormations((prevSelected) =>
      prevSelected.includes(formationId)
        ? prevSelected.filter((id) => id !== formationId)
        : [...prevSelected, formationId]
    );
  };

  const handleSelectAll = () => {
    if (selectedFormations.length === paginatedData?.length) {
      setSelectedFormations([]);
    } else {
      setSelectedFormations(paginatedData?.map((formation) => formation._id) || []);
    }
  };

  const handleDeleteFormations = () => {
    if (
      window.confirm(
        "Êtes-vous sûr de vouloir supprimer les formations sélectionnées ?"
      )
    ) {
      deleteFormation(
        { ids: selectedFormations },
        {
          onSuccess: () => {
            setSelectedFormations([]);
          },
          onError: (error) => {
            console.error("Erreur lors de la suppression des formations :", error);
          },
        }
      );
    }
  };
  
  if (isLoading) return <div>Loading formations...</div>;
  if (error) return <div>Error fetching formations</div>;

  return (
    <div className="mx-auto mb-12 px-6 bg-white rounded-lg shadow-lg max-w-7xl">
      <div className="text-center text-xl font-semibold">Liste des Formations</div>

      <div className="mb-4 flex justify-between items-center">
        <input
          type="text"
          placeholder="Rechercher par nom..."
          className="border p-2 rounded"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      <div className="flex flex-col sm:flex-row items-center gap-4">
  {selectedFormations.length > 0 && (
    <Button
      className="w-full sm:w-auto bg-red-500 text-white hover:bg-red-600 px-4 py-2"
      onClick={handleDeleteFormations}
      disabled={isDeleting}
    >
      Supprimer
    </Button>
  )}
  <Button
    className="w-full sm:w-auto bg-blue-500 text-white hover:bg-blue-600 px-4 py-2"
    onClick={handleNavigate}
  >
    Ajouter une Formation
  </Button>
</div>

      </div>

      <Table>
        <thead>
          <TableRow>
            <TableHead>
              <Checkbox
                checked={selectedFormations.length === paginatedData?.length}
                onCheckedChange={handleSelectAll}
              />
            </TableHead>
            <TableHead>Nom</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Niveau</TableHead>
            <TableHead>Frais d'inscription</TableHead>
            <TableHead>Frais de scolarité</TableHead>
            <TableHead>Date de création</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </thead>
        <TableBody>
          {paginatedData?.map((formation) => (
            <TableRow key={formation._id}>
              <TableCell>
                <Checkbox
                  checked={selectedFormations.includes(formation._id)}
                  onCheckedChange={() => handleFormationSelect(formation._id)}
                />
              </TableCell>
              <TableCell>{formation.name}</TableCell>
              <TableCell>{formation.type}</TableCell>
              <TableCell>{formation.level}</TableCell>
              <TableCell>{formation.registrationFee} D</TableCell>
              <TableCell>{formation.tuitionFee} D</TableCell>
              <TableCell>
                {new Date(formation.dateCreated).toLocaleDateString("fr-FR")}
              </TableCell>
              <TableCell>
              <Tooltip>
                {/* icon of update */}
                  <TooltipTrigger asChild>
                    <Button
                      variant="outline"
                      className="p-2"
                      onClick={() => navigate(`/Formations/update/${formation._id}`)}
                    >
                      <EditOne style={{ width: "24px", height: "24px" }} />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="text-white bg-gray-800">
                    Modifier ce cours
                  </TooltipContent>
                </Tooltip>
                {/* icon of details */}
                <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  className="p-2"
                 
                >
                <Eye style={{ width: "24px", height: "24px" }}/>
                </Button>
              </TooltipTrigger>
                <TooltipContent side="top" className="text-white bg-gray-800">
                  Voir les détails
                </TooltipContent>
              </Tooltip>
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

export default FormationList;
