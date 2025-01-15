import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetClassAndFormation, useAddGrade, useGetGradesByClassId } from "@/hooks/useGrades";
import { Select, SelectItem, SelectContent, SelectTrigger } from "@/components/ui/select";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, ArrowLeft } from "lucide-react"; 
import { Input } from "@/components/ui/input";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const formSchema = z.object({
  grades: z.record(
    z.preprocess(
      (val) => (val === "" ? undefined : Number(val)), // Convertir une chaîne vide en undefined
      z
        .number({ required_error: "La note est requise" }) // Valider comme nombre requis
        .min(0, { message: "La note doit être un nombre positif" })
    )
  ),
});

export default function AddGrades() {
  const { classId } = useParams<{ classId: string }>();
  const navigate = useNavigate();
  const { data, isLoading, error } = useGetClassAndFormation(classId);
  const addGradeMutation = useAddGrade();

  const [selectedCourse, setSelectedCourse] = useState(""); 
  const { data: gradesData } = useGetGradesByClassId(classId);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      grades: {},
    },
  });

  useEffect(() => {
    if (selectedCourse) {
      // Filtrer les notes correspondant au cours sélectionné
      const filteredGrades = gradesData?.filter(
        (grade) => grade.courseId === selectedCourse
      ) || [];
      
      // Mapper les notes pour les étudiants de la classe
      const initialGrades = data?.students.reduce((acc, student) => {
        const gradeForStudent = filteredGrades.find(
          (grade) => grade.studentId === student.id
        );
        acc[student.id] = gradeForStudent ? gradeForStudent.grade : ""; // Note existante ou vide
        return acc;
      }, {});
  
      // Réinitialiser le formulaire avec les nouvelles données
      form.reset({ grades: initialGrades });
    } else {
      // Si aucun cours sélectionné, réinitialiser les données des notes
      form.reset({ grades: {} });
    }
  }, [selectedCourse, gradesData, data?.students, form]);
  
  
  

  const handleCourseChange = (courseId) => {
    setSelectedCourse(courseId); // Met à jour le cours sélectionné
  };

  const handleSave = form.handleSubmit((data) => {
    const gradesData = Object.entries(data.grades).map(([studentId, grade]) => ({
      studentId,
      courseId: selectedCourse,
      grade: Number(grade),
      classId,
    }));

    addGradeMutation.mutate({ gradesData });
  });

  const handleBack = () => {
    navigate(-1); // Retour à la page précédente
  };

  if (isLoading) return <div>Chargement...</div>;
  if (error) return <div>Erreur : {error.message}</div>;

  return (
    <div className="mt-10 bg-white px-9 flex flex-col items-center p-10 rounded-lg shadow-md mx-8">
      <h1 className="text-2xl text-center mb-9">Ajouter ou Modifier les Notes</h1>

      {/* Sélection du cours */}
      <div className="mb-6 w-full max-w-md">
        <h2 className="text-lg font-medium mb-3">Choisir un cours</h2>
        <Select
          value={selectedCourse}
          onValueChange={handleCourseChange}
        >
          <SelectTrigger className="text-black bg-white w-full">
            <span>
              {selectedCourse
                ? data?.courses?.find((course) => course.id === selectedCourse)?.name
                : "Sélectionner un cours"}
            </span>
          </SelectTrigger>

          <SelectContent>
            {data?.courses?.map((course) => (
              <SelectItem key={course.id} value={course.id}> 
                {course.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Tableau des étudiants */}
      {selectedCourse ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nom de l'Étudiant</TableHead>
              <TableHead>Note</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
  {data.students.map((student) => {
    const studentGrade = gradesData?.find(
      (grade) => grade.studentId === student.id && grade.courseId === selectedCourse
    );

    return (
      <TableRow key={student.id}>
        <TableCell>{student.name}</TableCell>
        <TableCell>
          <Controller
            name={`grades.${student.id}`}
            control={form.control}
            defaultValue={studentGrade ? studentGrade.grade : ""}
            render={({ field, fieldState }) => (
              <div>
                <Input
                  {...field}
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="Note"
                  className={`border p-1 ${fieldState.error ? "border-red-500" : "border-gray-300"}`}
                  onWheel={(e) => {
                    e.currentTarget.blur(); 
                  }}
                />
                {fieldState.error && (
                  <p className="text-red-500 text-sm">La note est requise</p>
                )}
              </div>
            )}
          />
        </TableCell>
      </TableRow>
    );
  })}
</TableBody>


        </Table>
      ) : (
        <p className="text-gray-500 mt-6">Veuillez sélectionner un cours pour commencer à saisir les notes.</p>
      )}

      {/* Boutons Retour et Enregistrer */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center p-5 w-full">
        <Button onClick={handleBack} className="bg-gray-300 hover:bg-gray-400 text-black" variant="default">
          <ArrowLeft className="h-5 w-5" /> Retour
        </Button>
        <Button
          variant="default"
          onClick={handleSave}
          disabled={!selectedCourse || addGradeMutation.isLoading}
          className="w-full sm:w-auto bg-green-700 text-white hover:bg-green-600 flex items-center gap-2"
        >
          <Plus className="h-5 w-5" />
          {addGradeMutation.isLoading ? "Enregistrement..." : "Enregistrer"}
        </Button>
      </div>
    </div>
  );
}