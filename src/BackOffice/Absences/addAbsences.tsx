import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import * as z from "zod";
import { useStudentsByClass, useAddAbsence, useClassCourses } from "@/hooks/useAbsences";
import { Checkbox } from "@/components/ui/checkbox";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Table, TableHeader, TableBody,TableRow,TableHead,TableCell, } from "@/components/ui/table";
import { Select, SelectItem, SelectContent, SelectTrigger } from "@/components/ui/select";
import { FormProvider } from "react-hook-form";
import { Plus, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";


const formSchema = z.object({
  courseSelect: z.string().min(2, { message: "Le cours est requis" }),
  date: z.string().nonempty({ message: "La date est requise" }),
  timeStart: z.string().nonempty({ message: "L'heure de début est requise" }),
  timeEnd: z.string().nonempty({ message: "L'heure de fin est requise" }),
})




export default function AddAbsences ()  {
  const { classId } = useParams<{ classId: string }>();
  const [courseError, setCourseError] = useState(""); // State for course error
  const { data: students = [], isLoading: studentsLoading, error: studentsError } = useStudentsByClass(classId);
  const { data: courses = [], isLoading: coursesLoading, error: coursesError } = useClassCourses(classId);
  const addAbsenceMutation = useAddAbsence();
  // const { classId } = useParams();
  const [selectedStudents, setSelectedStudents] = useState({});
  // Mettre à jour l'état après le chargement des étudiants
useEffect(() => {
  if (students.length > 0) {
    const initialState = {};
    students.forEach((student) => {
      initialState[student.studentId] = { present: true, absent: false, reason: "" };
    });
    setSelectedStudents(initialState);
  }
}, [students]); 
  
  
  
  const [formData, setFormData] = useState({
    courseName: "",
    date: new Date().toISOString().split('T')[0],
    timeStart: "",
    timeEnd: "",
  });
 

  const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        courseSelect: "",
        timeStart: "",
        date: new Date().toISOString().split('T')[0],
       timeEnd: "",
     
      },
    });
  
  

 


  const handleCheckboxChange = (studentId, field) => {
    setSelectedStudents((prevState) => {
      const newState = { ...prevState };
  
      if (field === "absent") {
        newState[studentId] = { present: false, absent: true, reason: newState[studentId]?.reason || "" };
      } else {
        newState[studentId] = { present: true, absent: false, reason: "" };
      }
  
      // Désactiver la case de l'autre état (absent/present)
      if (field === "absent" && newState[studentId].present) {
        newState[studentId].present = false;
      } else if (field === "present" && newState[studentId].absent) {
        newState[studentId].absent = false;
      }
  
      return newState;
    });
  };
  

  const handleReasonChange = (studentId, reason) => {
    setSelectedStudents((prevState) => {
      const newState = { ...prevState };
      newState[studentId].reason = reason; 
      return newState;
    });
  };

  
  const handleSubmit = (data) => {
    const absenceData = {
      attendance: Object.entries(selectedStudents).map(([studentId, { present, reason }]) => ({
        studentId,
        present,
        reason: present ? "" : (reason.trim() === "" ? "Non justifiée" : reason), // Appliquez "Non justifiée" ici
      })),
      courseName: data.courseSelect,
      dayScheme: [
        {
          day: data.date,
          times: [
            {
              timeStart: data.timeStart,
              timeEnd: data.timeEnd,
            },
          ],
        },
      ],
    };
  
    addAbsenceMutation.mutate(
      { classId, ...absenceData },
      {
        onSuccess: () => {
          alert("Absences ajoutées avec succès !");
          form.reset();
          setSelectedStudents(
            students.reduce((acc, student) => {
              acc[student.studentId] = { present: true, absent: false, reason: "" };
              return acc;
            }, {})
          );
        },
        onError: (error) => {
          console.error("Error saving absences:", error.response?.data || error.message);
          alert("Erreur lors de l'ajout des absences.");
        },
      }
    );
  };
  

  return (
    <FormProvider {...form}>
    <Card className="mt-10 bg-white px-9 flex justify-center items-center p-10 rounded-lg shadow-md mx-8">
    <form className="w-full max-w-full" onSubmit={form.handleSubmit(handleSubmit)}>
        <h1 className="flex justify-center items-center mb-9 text-2xl">Fiche de Présence</h1>
        <div className="flex flex-wrap -mx-4 mb-6">
          <div className="w-full md:w-1/2 px-4 mb-6 md:mb-5">
          <FormField
  control={form.control}
  name="courseSelect"
  render={({ field }) => (
    <FormItem>
      <FormLabel>
        Sélectionner le cours<span className="text-red-500">*</span>
      </FormLabel>
      <FormControl>
        <Select
          value={field.value} // Utilisez la valeur de Zod
          onValueChange={(value) => {
            field.onChange(value); // Appelle `onChange` pour mettre à jour Zod
          }}
        >
          <SelectTrigger className="text-black bg-white">
            <span>{field.value || "Choisir un cours"}</span>
          </SelectTrigger>
          <SelectContent>
            {coursesLoading ? (
              <SelectItem value="loading" disabled>
                Aucun cours disponible, en chargement...
              </SelectItem>
            ) : courses.length > 0 ? (
              courses.map((course) => (
                <SelectItem key={course.id} value={course.courseName}>
                  {course.courseName}
                </SelectItem>
              ))
            ) : (
              <SelectItem value="no-courses" disabled>
                Aucun cours disponible
              </SelectItem>
            )}
          </SelectContent>
        </Select>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>

          </div>
          <div className="w-full md:w-1/2 px-4 mb-6 md:mb-0">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date<span className="text-red-500">*</span></FormLabel>
                <FormControl>
                  <Input  type="date" placeholder="Date"    {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          </div>
          <div className="w-full md:w-1/2 px-4">
          <FormField
              control={form.control}
              name="timeStart"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Heure de Début de cours<span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                    <Input
                      type="time"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-full md:w-1/2 px-4">
          <FormField
              control={form.control}
              name="timeEnd"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Heure de Fin de cours<span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                    <Input
                      type="time"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className="max-h-96 overflow-y-auto">   
        <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Présent(e)</TableHead>
                  <TableHead>Absent(e)</TableHead>
                  <TableHead>Raison</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.studentId}>
                    <TableCell>{`${student.firstName} ${student.lastName}`}</TableCell>
                    <TableCell>
                      <Checkbox
                        checked={!!selectedStudents[student.studentId]?.present}
                        onCheckedChange={() => handleCheckboxChange(student.studentId, "present")}
                      />
                    </TableCell>
                    <TableCell>
                      <Checkbox
                        checked={!!selectedStudents[student.studentId]?.absent}
                        onCheckedChange={() => handleCheckboxChange(student.studentId, "absent")}
                      />
                    </TableCell>
                    <TableCell>
                    <Input
                        id={`reason-${student.studentId}`}
                        type="text"
                        name="reason"
                        placeholder="Ajoutez une raison (facultatif)"
                        value={selectedStudents[student.studentId]?.reason || ""}
                        onChange={(e) => handleReasonChange(student.studentId, e.target.value)}
                        disabled={selectedStudents[student.studentId]?.present}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </div>


        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center p-5 w-full">
        <Button
          className="w-full sm:w-auto bg-gray-700 text-white hover:bg-gray-600 flex items-center gap-2"
          onClick={() => navigate("/formations")}
          variant="default"
        >
          <ArrowLeft className="h-5 w-5" /> Retour
        </Button>

        <Button
          className="w-full sm:w-auto bg-green-700 text-white hover:bg-green-600 flex items-center gap-2"
          type="submit"
          variant="default"
        >
          <Plus className="h-5 w-5" /> Enregistrer
        </Button>
      </div>

        {/* <button
          type="submit"
          className="mt-4 w-36 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          Enregistrer
        </button> */}
      </form>
    </Card>
    </FormProvider>
  );
};


