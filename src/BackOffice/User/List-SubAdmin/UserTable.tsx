import React, { useState, useMemo} from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CheckCircle,
  XCircle,
  Eye,
  ToggleLeft,
  ToggleRight,
  Search,
  ChevronDown,
  Archive,
  Trash2,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  useGetUsers,
  useUpdateStatusUser,
  useArchiveUser,
} from "@/hooks/useUser";

function UserTable() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [statusUpdateUser, setStatusUpdateUser] = useState(null);
  const [searchFields, setSearchFields] = useState([
    "username",
    "firstName",
    "lastName",
    "email",
  ]);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showArchived, setShowArchived] = useState(false);

  const { data: users = [], isLoading, isError } = useGetUsers();
  const { mutate: updateUserStatus } = useUpdateStatusUser();
  const { mutate: archiveUsers } = useArchiveUser();

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchRegex = new RegExp(searchTerm, "i");
      const matchesSearch = searchFields.some((field) =>
        searchRegex.test(user[field]?.toString() || "")
      );
      return matchesSearch && (showArchived ? user.archived : !user.archived);
    });
  }, [searchTerm, searchFields, users, showArchived]);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (
    username: string,
    currentStatus: "actif" | "inactif"
  ) => {
    const newStatus = currentStatus === "actif" ? "inactif" : "actif";
    updateUserStatus({
      updatedUser: { status: newStatus },
      username: username,
    });
    setStatusUpdateUser(null);
  };

  const handlePaginationChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const toggleSearchField = (field: string) => {
    setSearchFields((prev) =>
      prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field]
    );
  };

  const handleSelectUser = (username: string) => {
    setSelectedUsers((prev) =>
      prev.includes(username)
        ? prev.filter((u) => u !== username)
        : [...prev, username]
    );
  };

  const handleSelectAllUsers = () => {
    if (selectedUsers.length === currentUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(currentUsers.map((user) => user.username));
    }
  };

  const handleArchiveUsers = () => {
    if (selectedUsers.length > 0) {
      if (showArchived) {
        // Implement delete logic
        console.log(`Deleting users: ${selectedUsers.join(", ")}`);
      } else {
        archiveUsers(selectedUsers);
      }
      setSelectedUsers([]);
    } else {
      console.error("No users selected for action");
    }
  };

  const handleRestoreUser = (username: string) => {
    archiveUsers(username);
  };

  return (
    <Card className="w-full max-w-7xl mx-auto my-8">
      <div className="space-y-4 m-5">
        <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
          <div className="relative flex-grow w-full sm:w-auto">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              type="search"
              placeholder="Search users..."
              value={searchTerm}
              onChange={handleSearch}
              className="pl-8 pr-4 py-2 w-full"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full sm:w-auto">
                Fields <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              {[
                "username",
                "firstName",
                "lastName",
                "email",
                "state",
                "genre",
                "phone",
              ].map((field) => (
                <DropdownMenuCheckboxItem
                  key={field}
                  checked={searchFields.includes(field)}
                  onCheckedChange={() => toggleSearchField(field)}
                >
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {searchTerm && (
            <Button
              variant="outline"
              onClick={() => setSearchTerm("")}
              className="w-full sm:w-auto"
            >
              Clear
            </Button>
          )}
          <Button
            onClick={() => navigate("/create-sub-admin")}
            className="w-full sm:w-auto"
          >
            Ajouter un utilisateur
          </Button>
          {selectedUsers.length > 0 && (
            <Button
              onClick={handleArchiveUsers}
              className="w-full sm:w-auto"
              variant="destructive"
            >
              {showArchived ? (
                <>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Supprimer ({selectedUsers.length})
                </>
              ) : (
                <>
                  <Archive className="mr-2 h-4 w-4" />
                  Archiver ({selectedUsers.length})
                </>
              )}
            </Button>
          )}
        </div>

        <div className="flex items-center space-x-2 mb-4">
          <Switch
            id="show-archived"
            checked={showArchived}
            onCheckedChange={setShowArchived}
          />
          <label htmlFor="show-archived">
            {showArchived
              ? "Afficher les utilisateurs archivés"
              : "Afficher les utilisateurs actifs"}
          </label>
        </div>

        {isError && (
          <div className="text-red-500 text-center">Error fetching users!</div>
        )}

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">
                  <Checkbox
                    checked={selectedUsers.length === currentUsers.length}
                    onCheckedChange={handleSelectAllUsers}
                    aria-label="Sélectionner tous"
                  />
                </TableHead>
                <TableHead className="w-[100px]">Nom d'utilisateur</TableHead>
                <TableHead>Nom</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="hidden sm:table-cell">État</TableHead>
                <TableHead className="hidden sm:table-cell">Genre</TableHead>
                <TableHead className="hidden sm:table-cell">
                  Téléphone
                </TableHead>
                <TableHead>Rôle</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading
                ? Array.from({ length: usersPerPage }).map((_, index) => (
                    <TableRow key={index}>
                      {Array.from({ length: 10 }).map((_, cellIndex) => (
                        <TableCell key={cellIndex}>
                          <Skeleton className="h-6 w-full" />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                : currentUsers.map((user) => (
                    <TableRow
                      key={user._id}
                      className={user.archived ? "bg-gray-100" : ""}
                    >
                      <TableCell>
                        <Checkbox
                          checked={selectedUsers.includes(user.username)}
                          onCheckedChange={() =>
                            handleSelectUser(user.username)
                          }
                          aria-label={`Sélectionner ${user.username}`}
                        />
                      </TableCell>
                      <TableCell className="font-medium">
                        {user.username}
                      </TableCell>
                      <TableCell>{`${user.firstName} ${user.lastName}`}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {user.address.state}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {user.gender}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {user.phone}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            user.role === "sub-admin" ? "default" : "secondary"
                          }
                        >
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              {user.status === "actif" ? (
                                <CheckCircle className="text-green-500" />
                              ) : (
                                <XCircle className="text-red-500" />
                              )}
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>
                                {user.status === "actif" ? "Actif" : "Inactif"}
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Link
                                  to={`/profile-sub-admin/${user.username}`}
                                >
                                  <Button variant="ghost" size="icon">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </Link>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Voir le profil</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>

                          {user.archived ? (
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() =>
                                      handleRestoreUser(user.username)
                                    }
                                  >
                                    <RefreshCw className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Restaurer l'utilisateur</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          ) : (
                            <Dialog>
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <DialogTrigger asChild>
                                      <Button variant="ghost" size="icon">
                                        {user.status === "actif" ? (
                                          <ToggleRight className="h-4 w-4" />
                                        ) : (
                                          <ToggleLeft className="h-4 w-4" />
                                        )}
                                      </Button>
                                    </DialogTrigger>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p>
                                      {user.status === "actif"
                                        ? "Désactiver"
                                        : "Activer"}{" "}
                                      l'utilisateur
                                    </p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>

                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>
                                    Confirmer le changement de statut
                                  </DialogTitle>
                                  <DialogDescription>
                                    Êtes-vous sûr de vouloir{" "}
                                    {user.status === "actif"
                                      ? "désactiver"
                                      : "activer"}{" "}
                                    cet utilisateur ?
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="flex justify-end space-x-2">
                                  <Button
                                    variant="outline"
                                    onClick={() => setStatusUpdateUser(null)}
                                  >
                                    Annuler
                                  </Button>
                                  <Button
                                    onClick={() =>
                                      handleStatusChange(
                                        user.username,
                                        user.status === "actif"
                                          ? "inactif"
                                          : "actif"
                                      )
                                    }
                                  >
                                    Confirmer
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          <div>
            <span className="text-sm text-gray-500">
              Showing {indexOfFirstUser + 1} to{" "}
              {Math.min(indexOfLastUser, filteredUsers.length)} of{" "}
              {filteredUsers.length} users
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              onClick={() =>
                handlePaginationChange(Math.max(currentPage - 1, 1))
              }
              disabled={currentPage === 1}
              variant="outline"
            >
              Previous
            </Button>
            <span className="text-sm font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              onClick={() =>
                handlePaginationChange(Math.min(currentPage + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              variant="outline"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default UserTable;
