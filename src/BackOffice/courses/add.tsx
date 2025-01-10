import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useAddCourse } from "@/hooks/useCourse"; 
import { useFetchTeachers } from "@/hooks/useTeacher";
import { Select, SelectItem, SelectContent, SelectTrigger } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { Plus, ArrowLeft } from "lucide-react"; 
import { useState } from "react";
import {Trash } from "@mynaui/icons-react";
import { Tooltip,TooltipTrigger,TooltipContent } from "@/components/ui/tooltip";

const formSchema = z.object({
  name: z.string().min(2, { message: "Le nom du cours est requis" }),
  description: z.string().min(10, { message: "La description doit contenir au moins 10 caractères" }),
  teacherIds: z.array(z.string()).optional(),
});

export default function AddCourse() {
  const addCourseMutation = useAddCourse();
  const navigate = useNavigate();
  const { data: teachers, isLoading } = useFetchTeachers({});
  const [selectedTeachers, setSelectedTeachers] = useState([]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      teacherIds: [],
    },
  });

  const onSubmit = (values) => {
    addCourseMutation.mutate(values, {
      onSuccess: () => {
        form.reset();
        setTimeout(() => {
          navigate("/courses");
        }, 2000);
      },
    });
  };

  const handleTeacherChange = (value) => {
    const values = Array.isArray(value) ? value : [value];
    const newSelectedTeachers = [...selectedTeachers, ...values];

    // Mettre à jour le champ teacherIds du formulaire
    setSelectedTeachers(newSelectedTeachers);
    form.setValue("teacherIds", newSelectedTeachers);
  };

  const removeTeacher = (teacherId) => {
    const updatedSelectedTeachers = selectedTeachers.filter((id) => id !== teacherId);
    setSelectedTeachers(updatedSelectedTeachers);
    form.setValue("teacherIds", updatedSelectedTeachers);
  };

  return (
    <div className="max-w-full mx-auto p-4 lg:p-6">
      <h1 className="text-2xl font-bold mb-4 lg:mb-6 text-center">Ajouter un Cours</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 lg:gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom du Cours</FormLabel>
                <FormControl>
                  <Input placeholder="Nom du Cours" {...field} />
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

         

          {/* Sélecteur d'enseignants */}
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
                      {isLoading ? (
                        <SelectItem disabled value="loading">
                          Chargement des enseignants...
                        </SelectItem>
                      ) : (
                        teachers && teachers.length > 0 ? (
                          teachers
                            .filter((teacher) => !selectedTeachers.includes(teacher._id)) // Exclure les enseignants sélectionnés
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

          {selectedTeachers.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold">Enseignants Sélectionnés:</h2>
              <ul>
                {selectedTeachers.map((teacherId) => (
                  <li key={teacherId} className="flex justify-between items-center">
                    <span>
                      {teachers.find((teacher) => teacher._id === teacherId)?.personalInfo.firstName} 
                      {teachers.find((teacher) => teacher._id === teacherId)?.personalInfo.lastName}
                    </span>
                    <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="outline"
                      className="p-2"
                      onClick={() => removeTeacher(teacherId)}
                     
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
                  Supprimer cet enseignant(e)
                  </TooltipContent>
                </Tooltip>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Button
              className="bg-gray-700 text-white hover:bg-gray-600 flex items-center gap-2"
              onClick={() => navigate("/courses")}
              variant="default"
            >
              <ArrowLeft className="h-5 w-5" /> Retour aux Cours
            </Button>

            <Button
              className="bg-green-700 text-white hover:bg-green-600 flex items-center gap-2"
              type="submit"
              variant="default"
            >
              <Plus className="h-5 w-5" /> Ajouter un Cours
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}