import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCourseById, useUpdateCourse } from "@/hooks/useCourse";
import { useFetchTeachers } from "@/hooks/useTeacher";
import { Select, SelectItem, SelectContent, SelectTrigger } from "@/components/ui/select";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Edit} from "lucide-react";
import {Trash } from "@mynaui/icons-react";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";

const formSchema = z.object({
  name: z.string().min(2, { message: "Le nom du cours est requis" }),
  description: z.string().min(10, { message: "La description doit contenir au moins 10 caractères" }),

});

export default function UpdateCourse() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: courseData, isLoading: isCourseLoading, error: courseError } = useCourseById(id);
  const updateCourseMutation = useUpdateCourse();
  const { data: teachers = [], isLoading: isTeachersLoading } = useFetchTeachers({});
  
  const [selectedTeachers, setSelectedTeachers] = useState<string[]>([]);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      teacherIds: [], // Start with an empty array
    },
  });

  useEffect(() => {
    if (courseData) {
      form.reset({
        name: courseData.name,
        description: courseData.description,
        teacherIds: courseData.teacherIds || [],
      });
      setSelectedTeachers(courseData.teacherIds || []);
    }
  }, [id, courseData, form]);
  
  const handleTeacherChange = (selectedId) => {
    const selectedTeacher = teachers.find((teacher) => teacher._id === selectedId);
    if (selectedTeacher) {
      const updatedTeachers = [...selectedTeachers, selectedTeacher];
      setSelectedTeachers(updatedTeachers);
      form.setValue("teacherIds", updatedTeachers.map((teacher) => teacher._id)); // Mettre à jour le formulaire
    }
  };
  const removeTeacher = (teacherToRemove) => {
    const updatedTeachers = selectedTeachers.filter((teacher) => teacher._id !== teacherToRemove._id);
    setSelectedTeachers(updatedTeachers);
    form.setValue("teacherIds", updatedTeachers.map((teacher) => teacher._id)); // Mettre à jour le formulaire
  };
  

  const onSubmit = (values) => {
    const updates = {
      ...values,
      teacherIds: selectedTeachers.map((teacher) => teacher._id), // Assurez-vous que cette clé contient les IDs
    };
  
    updateCourseMutation.mutate(
      { id, updates },
      {
        onSuccess: () => {
          form.reset();
          navigate("/courses");
        },
        onError: (error) => {
          console.error("Erreur lors de la mise à jour :", error);
        },
      }
    );
  };

  const handleBackClick = () => {
    if (courseData) {
      form.reset({
        name: courseData.name,
        description: courseData.description,
        teacherIds: courseData.teacherIds || [],
      });
      setSelectedTeachers(courseData.teacherIds || []);
    }
    navigate("/courses");
  };
  

  if (isCourseLoading || isTeachersLoading) {
    return <p>Chargement des données...</p>;
  }

  if (courseError) {
    return <p>Erreur lors du chargement des données.</p>;
  }

  return (
    <div className="max-w-full mx-auto p-4 lg:p-6">
      <h1 className="text-2xl font-bold mb-4 lg:mb-6 text-center">Mettre à Jour le Cours</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 lg:gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom du cours</FormLabel>
                <FormControl>
                  <Input placeholder="Nom du cours" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <textarea
                    className="w-full border rounded-md p-2 text-sm"
                    placeholder="Description"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
  control={form.control}
  name="teacherIds"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Enseignants</FormLabel>
      <FormControl>
        <Select
          multiple
          onValueChange={handleTeacherChange}
          className="text-black bg-white"
        >
          <SelectTrigger className="text-black bg-white">
            <span>Choisir des enseignants</span>
          </SelectTrigger>
          <SelectContent>
            {isTeachersLoading ? (
              <SelectItem disabled value="loading">
                Chargement des enseignants...
              </SelectItem>
            ) : (
              teachers.length > 0 ? (
                teachers
                .filter((teacher) => !selectedTeachers.some((selected) => selected._id === teacher._id))
                  .map((teacher) => (
                    <SelectItem key={teacher._id} value={teacher._id}>
                      {teacher.personalInfo.firstName} {teacher.personalInfo.lastName}
                    </SelectItem>
                  ))
              ) : (
                <SelectItem disabled value="no-teachers">
                  Aucun enseignant disponible
                </SelectItem>
              )
            )}
          </SelectContent>
        </Select>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>

         {/* Liste des enseignants affectés */}
{selectedTeachers.length > 0 && (
  <div>
    <h2 className="text-lg font-semibold">Enseignants Affectés :</h2>
    <ul>
      {selectedTeachers.map((teacherId) => {
        // Vérifier que teacherId existe avant d'accéder à _id
        if (!teacherId || !teacherId._id) return null;

        // Trouver l'enseignant correspondant dans la liste des enseignants
        const teacher = teachers.find((teacher) => teacher._id === teacherId._id);
        

        return (
          <li key={teacherId._id} className="flex justify-between items-center">
            <span>
              {teacher ? `${teacher.personalInfo.firstName} ${teacher.personalInfo.lastName}` : 'Inconnu'}
            </span>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  className="p-2"
                  onClick={() => removeTeacher(teacher)}
                >
                  <Trash style={{ width: "24px", height: "24px", color: "hsl(0 73.7% 41.8%)" }} />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="top" className="text-white bg-gray-800">
                Supprimer cet enseignant(e)
              </TooltipContent>
            </Tooltip>
          </li>
        );
      })}



    </ul>
  </div>
)}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Button
              className="bg-gray-700 text-white hover:bg-gray-600 flex items-center gap-2"
              onClick={handleBackClick}
              variant="default"
            >
              <ArrowLeft className="h-5 w-5" /> Retour aux Cours
            </Button>
            <Button
              className="bg-green-700 text-white hover:bg-green-600 flex items-center gap-2"
              type="submit"
              variant="default"
            >
              <Edit className="h-5 w-5" /> Mettre à Jour le Cours
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}