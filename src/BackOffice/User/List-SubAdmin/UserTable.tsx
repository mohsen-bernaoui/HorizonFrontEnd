import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  XCircle,
  Eye,
  ToggleLeft,
  ToggleRight,
  Search,
  ChevronDown,
} from "lucide-react";
import { users, User } from "@/utils/mock-data";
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

function UserTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [statusUpdateUser, setStatusUpdateUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchFields, setSearchFields] = useState<string[]>([
    "username",
    "firstName",
    "lastName",
    "email",
  ]);
  const [loading, setLoading] = useState(false);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchRegex = new RegExp(searchTerm, "i");
      return searchFields.some((field) =>
        searchRegex.test(user[field as keyof User].toString())
      );
    });
  }, [searchTerm, searchFields]);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (
    userId: string,
    newStatus: "active" | "inactive"
  ) => {
    setLoading(true);
    setTimeout(() => {
      console.log(`Updating user ${userId} status to ${newStatus}`);
      setStatusUpdateUser(null);
      setError(null);
      setLoading(false);
    }, 1000);
  };

  const handlePaginationChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const toggleSearchField = (field: string) => {
    setSearchFields((prev) =>
      prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field]
    );
  };

  return (
    <Card className="w-full max-w-4xl mx-auto mt-8 p-4 sm:p-6 lg:p-8">
      <div className="space-y-4">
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
        </div>

        {error && <div className="text-red-500 text-center">{error}</div>}

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Nom d'utilisateur</TableHead>
                <TableHead>Nom</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="hidden sm:table-cell">État</TableHead>
                <TableHead className="hidden sm:table-cell">Genre</TableHead>
                <TableHead className="hidden sm:table-cell">Numéro de téléphone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading
                ? Array.from({ length: usersPerPage }).map((_, index) => (
                    <TableRow key={index}>
                      {Array.from({ length: 8 }).map((_, cellIndex) => (
                        <TableCell key={cellIndex}>
                          <Skeleton className="h-6 w-full" />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                : currentUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">
                        {user.username}
                      </TableCell>
                      <TableCell>{`${user.firstName} ${user.lastName}`}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {user.state}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {user.genre}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {user.phone}
                      </TableCell>
                      <TableCell>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              {user.status === "active" ? (
                                <CheckCircle className="text-green-500" />
                              ) : (
                                <XCircle className="text-red-500" />
                              )}
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>
                                {user.status === "active"
                                  ? "Active"
                                  : "Inactive"}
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
                                <Link to={`/profile-sub-admin/${user.id}`}>
                                  <Button variant="ghost" size="icon">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </Link>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>View Profile</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>

                          <Dialog>
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <DialogTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                      {user.status === "active" ? (
                                        <ToggleRight className="h-4 w-4" />
                                      ) : (
                                        <ToggleLeft className="h-4 w-4" />
                                      )}
                                    </Button>
                                  </DialogTrigger>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>
                                    {user.status === "active"
                                      ? "Deactivate"
                                      : "Activate"}{" "}
                                    User
                                  </p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>

                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Confirm Status Change</DialogTitle>
                                <DialogDescription>
                                  Are you sure you want to{" "}
                                  {user.status === "active"
                                    ? "deactivate"
                                    : "activate"}{" "}
                                  this user?
                                </DialogDescription>
                              </DialogHeader>
                              <div className="flex justify-end space-x-2">
                                <Button
                                  variant="outline"
                                  onClick={() => setStatusUpdateUser(null)}
                                >
                                  Cancel
                                </Button>
                                <Button
                                  onClick={() =>
                                    handleStatusChange(
                                      user.id,
                                      user.status === "active"
                                        ? "inactive"
                                        : "active"
                                    )
                                  }
                                >
                                  Confirm
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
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
