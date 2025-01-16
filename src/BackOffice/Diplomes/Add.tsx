import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import * as z from "zod";
import { useStudentsByClass } from "@/hooks/useAbsences";
import { useAddDiploma,useGetDiplomasByClassId } from "@/hooks/useDiplome";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, ArrowLeft } from "lucide-react"; 
import { Bell } from "@mynaui/icons-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

const formSchema = z.object({
  classId: z.string().min(1, { message: "La classe est obligatoire." }),
  dateIssued: z.string().nonempty({ message: "La date d'émission est requise." }),
  studentIds: z.array(z.string()).min(1, { message: "Au moins un étudiant doit être sélectionné." }),
});

export default function AddDiplomas() {
  const navigate = useNavigate(); 
  const { classId } = useParams();
  const { data: students = [], isLoading: studentsLoading } = useStudentsByClass(classId);
  const addDiplomaMutation = useAddDiploma();
  const { data: diplomasData = {}, isLoading: diplomasLoading } = useGetDiplomasByClassId(classId);

  const handleBackClick = () => {
    setSelectedStudents([]);
    form.reset();
  
    navigate("/Classe"); 
  };
  
  // État pour les étudiants sélectionnés
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const graduatedStudentIds = diplomasData?.diplomas?.map((diploma) => diploma.student.id) || [];
  const allStudentsGraduated = students.every(student => graduatedStudentIds.includes(student.studentId));

  // Filtrage des étudiants selon la recherche
  const filteredStudents = students.filter((student) =>
    `${student.firstName} ${student.lastName}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  // Met à jour les étudiants sélectionnés par défaut après le chargement des données
  useEffect(() => {
    if (students.length > 0) {
      const initialSelection = students.map((student) => student.studentId);
      setSelectedStudents(initialSelection);
      form.setValue("studentIds", initialSelection);
    }
  }, [students]);

  const handleCheckboxChange = (studentId: string) => {
    setSelectedStudents((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId) 
        : [...prev, studentId] 
    );
  };

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      classId: classId || "",
      dateIssued: new Date().toISOString().split("T")[0],
      studentIds: [],
    },
  });

  const onSubmit = (data) => {
    // Exclure les étudiants déjà diplômés
    const eligibleStudents = selectedStudents.filter(
      (studentId) => !graduatedStudentIds.includes(studentId)
    );
  
    if (eligibleStudents.length === 0) {
      alert("Tous les étudiants sélectionnés sont déjà diplômés. Veuillez en sélectionner d'autres.");
      return;
    }
  
    const payload = { ...data, studentIds: eligibleStudents };
  
    addDiplomaMutation.mutate(payload, {
      onSuccess: () => {
        alert("Diplômes ajoutés avec succès !");
        form.reset();
        setSelectedStudents(
          students
            .filter((student) => !graduatedStudentIds.includes(student.studentId))
            .map((student) => student.studentId)
        );
        window.location.reload();
      },
      onError: (error) => {
        alert("Erreur lors de l'ajout des diplômes.");
      },
    });
  };
  

  return (
    <Card className="mt-10 bg-white px-9 flex justify-center items-center p-10 rounded-lg shadow-md mx-8">
      <Form {...form}>
        <form className="w-full max-w-full" onSubmit={form.handleSubmit(onSubmit)}>
          <h2 className="flex justify-center items-center mb-9 text-2xl">Remise des Diplômes</h2>

          {/* Affichage de la remarque conditionnelle */}
          <div className="mb-6 p-4 bg-violet-100 border-l-4 border-violet-400 text-gray-700 text-base font-normal rounded-md flex items-center">
          <Bell className="h-6 w-6 mr-2" />
          <p className="text-center flex-1">
            {allStudentsGraduated
              ? "Tous les étudiants sont diplômés. Aucun nouveau diplôme ne peut être ajouté."
              : "Les étudiants déjà diplômés sont marqués avec une coche désactivée. Vous pouvez sélectionner d'autres étudiants pour leur attribuer un diplôme."}
          </p>
        </div>




          <div className="w-full md:w-1/2 px-4">
            <FormField
              control={form.control}
              name="dateIssued"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date d'émission</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          {/* Barre de recherche */}
          {/* <div className="mb-4">
              <input
                type="text"
                placeholder="Rechercher un étudiant..."
                className="flex-1 w-2/5 border p-2 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div> */}
          <div className="mt-6">
            <h3 className="text-lg mb-2">Sélectionner les étudiants</h3>
            {studentsLoading ? (
              <p>Chargement des étudiants...</p>
            ) : (
              <div className={`overflow-y-auto ${students.length > 10 ? 'h-64' : ''}`}>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom de l'étudiant</TableHead>
                    <TableHead>Diplômé</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student) => (
                    <TableRow key={student.studentId}>
                      <TableCell>{`${student.firstName} ${student.lastName}`}</TableCell>
                      <TableCell>
                        <Checkbox
                          checked={selectedStudents.includes(student.studentId)}
                          disabled={graduatedStudentIds.includes(student.studentId)} 
                          onCheckedChange={() => handleCheckboxChange(student.studentId)}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center p-5 w-full">
            <Button
              className="w-full sm:w-auto bg-gray-700 text-white hover:bg-gray-600 flex items-center gap-2"
              variant="default"
              onClick={handleBackClick}
            >
              <ArrowLeft className="h-5 w-5" /> Retour
            </Button>

            <Button
              className="w-full sm:w-auto bg-green-700 text-white hover:bg-green-600 flex items-center gap-2"
              type="submit"
              variant="default"
            >
              <Plus className="h-5 w-5" /> Ajouter 
            </Button>
          </div>
        </form>
      </Form>
    </Card>
  );
}
