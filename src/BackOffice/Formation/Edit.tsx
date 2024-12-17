import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCourses } from "@/hooks/useCourse";
import { useUpdateFormation, useFormationById } from "@/hooks/useFormation";
import { useParams, useNavigate } from "react-router-dom";
import { Trash, PlusCircle } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Le nom est requis" }),
  type: z.string().min(2, { message: "Le type est requis" }),
  description: z.string().min(10, { message: "La description doit contenir au moins 10 caractères" }),
  level: z.string().min(2, { message: "Le niveau est requis" }),
  registrationFee: z.number().positive({ message: "Frais d'inscription requis" }),
  tuitionFee: z.number().positive({ message: "Frais de scolarité requis" }),
  courses: z.array(
    z.object({
      courseId: z.string().min(1, { message: "Course ID requis" }),
      coefficient: z.number().min(1, { message: "Coefficient requis" }),
    })
  ),
});

export default function UpdateFormation() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { data: courses, isLoading: isCoursesLoading, error: coursesError } = useCourses();
  const { data: formationData, isLoading: isFormationLoading, error: formationError } = useFormationById(id);
  const updateFormationMutation = useUpdateFormation();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      type: "",
      description: "",
      level: "",
      registrationFee: 0,
      tuitionFee: 0,
      courses: [],
    },
  });

  function getAvailableCourses(selectedCourses) {
    if (!courses) return [];
    const selectedCourseIds = selectedCourses.map((course) => course.courseId);
    // Filtrer les cours qui ne sont pas dans la liste des cours sélectionnés
    return courses.filter((course) => !selectedCourseIds.includes(course._id));
  }
  

  useEffect(() => {
    if (formationData) {
      // Assurez-vous que vous copiez les cours correctement
      const initialCourses = formationData.courses.map(course => ({
        courseId: course.courseId,
        coefficient: course.coefficient
      }));
      form.reset({ ...formationData, courses: initialCourses });
    }
  }, [formationData, form]);
  
  const handleCourseChange = (index, value) => {
    const currentCourses = form.getValues("courses");
    currentCourses[index].courseId = value; // Mettre à jour le cours sélectionné
    form.setValue("courses", currentCourses, { shouldValidate: true }); // Mettre à jour l'état du formulaire
  };
  
  

  const onSubmit = (values) => {
    const formattedCourses = values.courses.map((course) => ({
      courseName: courses.find((c) => c._id === course.courseId)?.name || "Unknown",
      coefficient: course.coefficient,
    }));

    const payload = {
      ...values,
      courses: formattedCourses,
    };

    updateFormationMutation.mutate(
      { id, updates: payload },
      {
        onSuccess: () => {
          form.reset();
          navigate("/formations");
        },
        onError: (error) => {
          console.error("Erreur lors de la mise à jour :", error);
        },
      }
    );
  };

  if (isCoursesLoading || isFormationLoading) {
    return <p>Chargement des données...</p>;
  }

  if (coursesError || formationError) {
    return <p>Erreur lors du chargement des données.</p>;
  }

  return (
    <div className="max-w-full mx-auto p-4 lg:p-6">
      <h1 className="text-2xl font-bold mb-4 lg:mb-6 text-center">Mettre à Jour la Formation</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 lg:gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom de la formation</FormLabel>
                <FormControl>
                  <Input placeholder="Nom de la formation" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Type de formation</FormLabel>
                <FormControl>
                  <Input placeholder="Type de formation" {...field} />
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
                  <Input placeholder="Description" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="level"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Niveau</FormLabel>
                <FormControl>
                  <Input placeholder="Niveau" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="registrationFee"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Frais d'inscription</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="Frais d'inscription" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="tuitionFee"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Frais de scolarité</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="Frais de scolarité" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div>
            <h2 className="font-bold mb-2">Cours associés</h2>
            {form.watch("courses")?.map((course, index) => (
              <div key={index} className="flex items-center gap-2">
               <FormField
                  control={form.control}
                  name={`courses.${index}.courseId`}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                      <select
                        className="border border-gray-300 rounded p-2"
                        value={course.courseId || ""}
                        onChange={(e) => handleCourseChange(index, e.target.value)}
                        >
                        <option value="" disabled>Sélectionnez un cours</option>
                        {getAvailableCourses(form.getValues("courses")).map((c) => (
                            <option key={c._id} value={c._id}>
                            {c.name}
                            </option>
                        ))}
                        </select>
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`courses.${index}.coefficient`}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input type="number" placeholder="Coefficient" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    const coursesCopy = [...form.getValues("courses")];
                    coursesCopy.splice(index, 1);
                    form.setValue("courses", coursesCopy);
                  }}
                >
                  <Trash />
                </Button>
              </div>
            ))}
           <Button
            type="button"
            onClick={() => {
                const coursesCopy = [...form.getValues("courses")];
                // Ajout d'une nouvelle entrée de cours vierge
                coursesCopy.push({ courseId: "", coefficient: 1 });
                form.setValue("courses", coursesCopy);
            }}
            >
              <PlusCircle className="mr-2" />
              Ajouter un cours
            </Button>
          </div>
          <Button type="submit">Mettre à Jour la Formation</Button>
        </form>
      </Form>
    </div>
  );
}
