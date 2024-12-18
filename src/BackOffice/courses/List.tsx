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
import { useCourses, useDeleteCourse } from "@/hooks/useCourse";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import useDebounce from "@/hooks/useDebounce";
import { useNavigate } from "react-router-dom";
import { EditOne,Eye,Calendar,Trash, Plus,X } from "@mynaui/icons-react";
import { Tooltip,TooltipTrigger,TooltipContent } from "@/components/ui/tooltip";


const CourseList = () => {
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate("/Courses/Ajouter");
  };

  const [currentPage, setCurrentPage] = React.useState(1);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCourses, setSelectedCourses] = React.useState<string[]>([]);
  const [coursesList, setCoursesList] = React.useState<any[]>([]); 
  const [isModalOpen, setIsModalOpen] = React.useState(false); 
  const [selectedCourse, setSelectedCourse] = React.useState<any>(null); 
  const itemsPerPage = 10;

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data: courses, error, isLoading } = useCourses();
  const { mutate: deleteCourse, isLoading: isDeleting } = useDeleteCourse();

  React.useEffect(() => {
    if (courses) {
      setCoursesList(courses); // Initialisez l'état local avec les cours récupérés
    }
  }, [courses]);

  const filteredData = coursesList?.filter((course) =>
    course.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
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

  const handleCourseSelect = (courseId: string) => {
    setSelectedCourses((prevSelected) =>
      prevSelected.includes(courseId)
        ? prevSelected.filter((id) => id !== courseId)
        : [...prevSelected, courseId]
    );
  };

  const handleSelectAll = () => {
    if (selectedCourses.length === paginatedData?.length) {
      setSelectedCourses([]); 
    } else {
      setSelectedCourses(paginatedData?.map((course) => course._id) || []);
    }
  };

  const handleDeleteCourses = () => {
    if (
      window.confirm("Êtes-vous sûr de vouloir supprimer les cours sélectionnés ?")
    ) {
      deleteCourse(
        { ids: selectedCourses },
        {
          onSuccess: () => {
            setSelectedCourses([]); 
            const updatedCourses = coursesList.filter(
              (course) => !selectedCourses.includes(course._id)
            );
            setCoursesList(updatedCourses); 
          },
          onError: (error) => {
            console.error("Erreur lors de la suppression des cours :", error);
          },
        }
      );
    }
  };

  const openModal = (course: any) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCourse(null);
  };


  if (isLoading) return <div>Loading courses...</div>;
  if (error) return <div>Error fetching courses</div>;

  return (
    <div className="mx-auto mb-12 px-6 bg-white rounded-lg shadow-lg max-w-7xl">
      <div className="text-center text-xl font-semibold">Liste des Courses</div>

      <div className="mb-4 flex justify-between items-center">
        <input
          type="text"
          placeholder="Rechercher par nom..."
          className="border p-2 rounded"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {selectedCourses.length > 0 && (
            <Button
           
              variant="destructive" 
              size="default" 
              onClick={handleDeleteCourses}
              disabled={isDeleting}
            >
              <X className="h-9 w-9" />
              Supprimer
            </Button>
          )}
          <Button
          className="bg-green-700 text-white hover:bg-green-600 "
           variant="default" 
          onClick={handleNavigate}
        >
          <Plus className="h-9 w-9" /> 
          Ajouter un Cours
        </Button>
        </div>
      </div>

      <Table>
        <thead>
          <TableRow>
            <TableHead>
              <Checkbox
                checked={selectedCourses.length === paginatedData?.length}
                onCheckedChange={handleSelectAll}
              />
            </TableHead>
            <TableHead>Nom</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Date de création</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </thead>
        <TableBody>
          {paginatedData?.map((course) => (
            <TableRow key={course._id}>
              <TableCell>
                <Checkbox
                  checked={selectedCourses.includes(course._id)}
                  onCheckedChange={() => handleCourseSelect(course._id)}
                />
              </TableCell>
              <TableCell>{course.name}</TableCell>
              <TableCell>
                {course.description?.length > 25
                  ? `${course.description.slice(0, 25)}....`
                  : course.description || "N/A"}
              </TableCell>
              <TableCell>
                {new Date(course.dateCreated).toLocaleDateString("fr-FR")}
              </TableCell>
              <TableCell>
              <Tooltip>
                {/* icon of update */}
                  <TooltipTrigger asChild>
                    <Button
                      variant="outline"
                      className="p-2"
                      onClick={() => navigate(`/Courses/update/${course._id}`)}
                    >
                      <EditOne style={{ width: "24px", height: "24px" ,color: "hsl(20.5 90.2% 48.2%)"}} />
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
                  onClick={() => openModal(course)}
                >
                <Eye style={{ width: "24px", height: "24px"  ,color: "hsl(221.2 83.2% 53.3%)"}}/>
                </Button>
              </TooltipTrigger>
                <TooltipContent side="top" className="text-white bg-gray-800">
                  Voir les détails
                </TooltipContent>
              </Tooltip>
               {/* icon of delete */}
               <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="outline"
                      className="p-2"
                      onClick={() => {
                        if (window.confirm("Êtes-vous sûr de vouloir supprimer ce cours ?")) {
                          deleteCourse(
                            { ids: [course._id] },
                            {
                              onSuccess: () => {
                                const updatedCourses = coursesList.filter(
                                  (c) => c._id !== course._id
                                );
                                setCoursesList(updatedCourses); 
                              },
                              onError: (error) => {
                                console.error("Erreur lors de la suppression :", error);
                              },
                            }
                          );
                        }
                      }}
                    >
                      <Trash
                        style={{
                          width: "24px",
                          height: "24px",
                          color: "hsl(0 73.7% 41.8%)", 
                        }}
                      />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="text-white bg-gray-800">
                    Supprimer ce cours
                  </TooltipContent>
                </Tooltip>
                </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

{/* Modal pour afficher les détails du cours */}
{isModalOpen && selectedCourse && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800 bg-opacity-50 transition-opacity duration-300 ease-out">
    <div className="bg-gradient-to-r from-gray-200 to-gray-100 rounded-3xl shadow-xl p-6 w-full max-w-lg transition-all duration-300 ease-in-out transform">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold text-gray-900 text-center">
          {selectedCourse.name}
        </h2>
      </div>
      <div className="overflow-auto max-h-64 mb-4">
        <p className="text-gray-800 text-sm leading-relaxed">{selectedCourse.description}</p>
      </div>
      <div className="mb-4 text-gray-600 flex items-center">
        {/* Icône de calendrier */}
        <Calendar style={{ width: "20px", height: "20px" }}  />
        <span className="font-medium">Date de création :</span>
        <span>{new Date(selectedCourse.dateCreated).toLocaleDateString("fr-FR")}</span>
      </div>
      <div className="flex justify-center">
        <Button
          variant="outline"
          onClick={closeModal}
          className="px-6 py-2 text-gray-700 font-semibold border-2 border-gray-300 rounded-full hover:bg-gray-100 transition-colors"
        >
          Fermer
        </Button>
      </div>
    </div>
  </div>
)}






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

export default CourseList;
