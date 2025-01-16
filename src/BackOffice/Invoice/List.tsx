import * as React from "react";
import {
  EllipsisVertical,
  ClipboardList,
  Filter,
  ChevronDown,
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useGetAllInvoices } from "@/hooks/useInvoice";
import { Button } from "@/components/ui/button";
import useDebounce from "@/hooks/useDebounce"; 
import { useNavigate } from "react-router-dom";

const InvoiceList = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isCollapsed, setIsCollapsed] = React.useState(true);
  const itemsPerPage = 10;
  const [searchQuery, setSearchQuery] = React.useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data, error, isLoading } = useGetAllInvoices({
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

  const formatDate = (dateString: string) => {
    if (!dateString) return "Date non disponible";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Date invalide";
    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "long",
      year: "numeric",
    };
    return new Intl.DateTimeFormat("fr-FR", options).format(date);
  };

  const handleViewDetails = (invoiceId: string) => {
    navigate(`/Factures/details/${invoiceId}`);
  };

  return (
    <div className="mx-auto mb-12 px-6 bg-white max-w-7xl">
      <div className="text-center mb-4 text-xl font-semibold">
        Liste des factures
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
        </Button>
      </div>

      <div className="rounded-lg shadow-lg">
        <Table>
          <thead>
            <TableRow>
              <TableHead>Nom et Prénom étudiant</TableHead>
              <TableHead>Nom de la Formation</TableHead>
              <TableHead>Type de la Formation</TableHead>
              <TableHead>Prix Total</TableHead>
              <TableHead>Montant Payé</TableHead>
              <TableHead>Solde Restant</TableHead>
              <TableHead>Statut</TableHead>
            </TableRow>
          </thead>

          <TableBody>
            {paginatedData?.map((invoice) => {
              const totalPaid = invoice?.payments?.reduce(
                (sum, payment) => sum + payment.amount,
                0
              );
              const remainingBalance = invoice?.totalAmount - totalPaid;

              return (
                <TableRow key={invoice._id}>
                  <TableCell>{`${invoice?.studentName?.firstName} ${invoice?.studentName?.lastName}`}</TableCell>
                  <TableCell>{invoice?.formationInfo?.name}</TableCell>
                  <TableCell>
                    {invoice?.invoiceType === "monthly" ? "mensuelle" : "annuelle"}
                  </TableCell>
                  <TableCell>{invoice?.totalAmount?.toFixed(2)} DTN</TableCell>
                  <TableCell>{totalPaid?.toFixed(2)} DTN</TableCell>
                  <TableCell>{remainingBalance?.toFixed(2)} DTN</TableCell>
                  <TableCell>{invoice?.status === 'paid' ? 'Payée' : 'Non payée'}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                          Options <EllipsisVertical />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuLabel>
                          Facture {invoice?.invoiceNumber}
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          <DropdownMenuItem
                            onClick={() => handleViewDetails(invoice._id)}
                          >
                            <ClipboardList />
                            <span>Voir les détails</span>
                          </DropdownMenuItem>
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
    </div>
  );
};

export default InvoiceList;