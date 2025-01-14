import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, CalendarX, ClipboardList, CreditCard, EllipsisVertical, FileStack, FileText, FolderOpen, Star, User, UserCircle } from "lucide-react";
import { ClasseDetailsSidePanel } from "./Components/ClasseDetailsSidePanel";
import { useGetClasseById, useEditClass, useUpdateClassStudents } from "@/hooks/useClasse";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useStudentsForClassEdit } from "@/hooks/useStudent";
import { Table, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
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
import {
    Pagination,
    PaginationContent,
    PaginationLink,
    PaginationItem,
    PaginationPrevious,
    PaginationNext,
    PaginationEllipsis,
} from "@/components/ui/pagination"
import { formatDate } from "@/utils/dateFormat";
// import { formatDate } from "@/utils/dateFormat";
const formSchema = z.object({
    formationId: z.string().min(2, { message: "La formation est requise" }),
    level: z.string().nonempty("Le niveau est requis"),
    students: z.array(z.string()).min(1, "Veuillez sélectionner au moins un étudiant"),
    // dateCreated: z.string().min(4, { message: "La date de création est requise" }),
});
export default function Etudentaffecter() {
    const { ClasseId } = useParams();

    const navigate = useNavigate();

    const { data: studentsData, isLoading, isErrorstudent } = useStudentsForClassEdit(ClasseId);
    const [currentPage, setCurrentPage] = React.useState(1);
    const itemsPerPage = 10;
    const { mutate: editstudentclasse } = useUpdateClassStudents(ClasseId);
    const [selectedStudents, setSelectedStudents] = React.useState<string[]>([]);
    const [allStudents, setAllStudents] = useState([]);
    const [editedclasse, setEditedclase] = useState(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const { data: classe, isclassLoading, isError } = useGetClasseById(ClasseId);
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {

            formationId: "",
            level: "",
            students: [],
            // dateCreated: currentYear.toString(),
        },
    });
    useEffect(() => {
        if (classe) {
            console.log("Données de la classe : ", classe);
            console.log("Étudiants affectés :", classe?.students);
            form.reset({
                formationId: classe.formationId?._id || "",
                level: classe.level || "",
                students: classe.students || [],
            });
            setEditedclase(classe); // Combinez les deux useEffect pour simplifier
          
        }
        if (isEditMode && studentsData) {
            setAllStudents([
                ...studentsData.assignedStudents,
                ...studentsData.unassignedStudents,
            ]);
             // Réinitialiser les étudiants sélectionnés avec ceux affectés
             if (selectedStudents.length === 0) {
                const initialSelectedStudents = studentsData.assignedStudents?.map(
                    (student) => student._id
                ) || [];
                setSelectedStudents(initialSelectedStudents);
            }
        
        }
    }, [classe, form, isEditMode, studentsData]);
    const totalPages = Math.ceil(classe?.students?.length / itemsPerPage);
    const handlePageChange = (page: number) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
    };

    const paginatedData = classe?.students?.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleStudentSelect = (studentId) => {
        setSelectedStudents((prevSelectedStudents) => {
            const isAlreadySelected = prevSelectedStudents.includes(studentId);
            console.log(
                `Student ${studentId} ${isAlreadySelected ? "deselected" : "selected"}`
            );
            if (isAlreadySelected) {
                return prevSelectedStudents.filter((id) => id !== studentId);
            } else {
                return [...prevSelectedStudents, studentId];
            }
        });
        console.log("slected", selectedStudents);
    };
      
    ////parit mt3a il modife 
    const handleEdit = () => {
        setIsEditMode(true);
    };



    const handleSave = async () => {
        try {
            console.log("ID de la classe :", classe?._id);
            console.log("Étudiants sélectionnés :", selectedStudents);
            if (!classe?._id) {
                console.error("L'ID de la classe est manquant !");
                return;
            }
            editstudentclasse({ classId: classe._id, students: selectedStudents });
            setIsEditMode(false);
        } catch (error) {
            console.error("Erreur lors de la modification des étudiants :", error);
        }
    };

    /////////////
    const handleViewDetails = (userId) => {
        navigate(`/Etudiants/details/${userId}`);
    };

    return (
        <div className="container mx-auto py-10 px-8">
            <h1 className="text-3xl font-bold mb-6">Détails de l'utilisateur</h1>
            <div className="flex flex-col lg:flex-row gap-6">
                <Card className="flex-grow sm:w-full w-72">
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <UserCircle className="mr-2 h-6 w-6" />
                            Etudent affecteé
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="mb-6">
                            <h2 className="text-2xl font-semibold">
                                {editedclasse?.level || "Niveau non spécifié"} - {editedclasse?.formationId?.name || "Formation inconnue"}

                            </h2>
                        </div>
                        <div className="rounded-lg shadow-lg">
                            <Table >
                                <thead>
                                    <TableRow>
                                        {isEditMode && (
                                            <TableHead>
                                              
                                            </TableHead>
                                        )}
                                        <TableHead>Nom</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Numero de telephone</TableHead>
                                        <TableHead>Date de naissance</TableHead>
                                        <TableHead></TableHead>
                                    </TableRow>
                                </thead>

                                {/* Table Body */}
                                <TableBody>
                                    {isEditMode ? (
                                        allStudents.map((student, index) => (
                                            <TableRow key={student._id || index}>
                                                <TableCell>
                                                    <Checkbox
                                                        checked={selectedStudents.includes(student._id)}
                                                        onCheckedChange={() => handleStudentSelect(student._id)}
                                                        id={`select-classe-${student._id}`}
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    {student.personalInfo?.firstName} {student.personalInfo?.lastName}
                                                </TableCell>
                                                <TableCell>
                                                    {student.personalInfo?.email || "Email non spécifié"}
                                                </TableCell>
                                                <TableCell>
                                                    {student.personalInfo?.phoneNumber || "Non spécifié"}
                                                </TableCell>
                                                <TableCell>
                                                    {formatDate(student.personalInfo?.dateOfBirth || "Non spécifiée")}
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        // Mode Affichage : Affiche uniquement les étudiants affectés
                                        editedclasse?.students && editedclasse.students.length > 0 ? (
                                            editedclasse.students.map((student, index) => (
                                                <TableRow key={student?._id || index}>
                                                  
                                                    <TableCell>
                                                        {student?.studentId?.personalInfo?.firstName}{" "}
                                                        {student?.studentId?.personalInfo?.lastName}
                                                    </TableCell>
                                                    <TableCell>
                                                        {student?.studentId?.personalInfo?.email || "Email non spécifié"}
                                                    </TableCell>
                                                    <TableCell>
                                                        {student?.studentId?.personalInfo?.phoneNumber || "Non spécifié"}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatDate(student?.studentId?.personalInfo?.dateOfBirth || "Non spécifiée")}
                                                    </TableCell>


                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={5}>Aucun étudiant affecté.</TableCell>
                                            </TableRow>
                                        )
                                    )}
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
                            <div style={{ marginTop: "1rem" }}>
                                {isEditMode ? (
                                    <>
                                        <Button onClick={() => setIsEditMode(false)}>Annuler</Button>
                                        <Button onClick={handleSave}>Enregistrer</Button>
                                    </>
                                ) : (
                                    <Button onClick={handleEdit}>Modifier</Button>
                                )}
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end space-x-2"></div>
                    </CardContent>
                </Card>
                <ClasseDetailsSidePanel
                    lastUpdated={
                        classe?.dateCreated && !isNaN(new Date(classe.dateCreated).getTime())
                            ? formatDate(classe.dateCreated)
                            : "Inconnu"
                    }
                />
            </div>
        </div>
    )

}