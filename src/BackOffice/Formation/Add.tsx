import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCourses } from "@/hooks/useCourse";
import { useAddFormation } from "@/hooks/useFormation";
import { PlusCircle, Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";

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


export default function AjouterFormation() {
  const { data: courses, isLoading, error } = useCourses();
  const addFormationMutation = useAddFormation();
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof formSchema>>({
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

  // Function to get available courses excluding already selected ones
  function getAvailableCourses(selectedCourses, currentIndex) {
    const selectedCourseIds = selectedCourses.map((course) => course.courseId);

    return courses.filter((course) => {
      return (
        !selectedCourseIds.includes(course._id) || // Non sélectionné
        selectedCourses[currentIndex]?.courseId === course._id // Déjà sélectionné pour cet index
      );
    });
  }
  

  function onSubmit(values) {
    const formattedCourses = values.courses.map((course) => ({
      courseName: courses.find(c => c._id === course.courseId)?.name,
      coefficient: course.coefficient,
    }));
  
    const payload = {
      ...values,
      courses: formattedCourses,
    };
  
    addFormationMutation.mutate(payload, {
      onSuccess: () => {
        form.reset();
        setTimeout(() => {
          navigate("/formations");
        }, 2000);
      },
    });
  }
  

  return (
    <div className="max-w-full mx-auto p-4 lg:p-6">
      <h1 className="text-2xl font-bold mb-4 lg:mb-6 text-center">Ajouter une Formation</h1>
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
                <FormLabel>Type</FormLabel>
                <FormControl>
                  <Input placeholder="Type (ex: en ligne, présentiel)" {...field} />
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
                  <Input placeholder="Niveau (ex: BTP, BTS ou CAP)" {...field} />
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
                  <Input
                    type="number"
                    placeholder="Frais d'inscription"
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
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
                  <Input
                    type="number"
                    placeholder="Frais de scolarité"
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
<FormField
  control={form.control}
  name="courses"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Cours</FormLabel>
      {field.value.map((course, index) => (
        <div key={index} className="flex items-center gap-2 mb-2">
          {/* Sélecteur de cours */}
          <select
                      className="border border-gray-300 rounded p-2"
                      value={course.courseId || ""}
                      onChange={(e) => {
                        const updatedCourses = [...field.value];
                        updatedCourses[index] = {
                          ...course,
                          courseId: e.target.value,
                          courseName:
                            courses.find((c) => c._id === e.target.value)?.name || "",
                        };
                        form.setValue("courses", updatedCourses);
                      }}
                    >
                      <option value="" disabled>
                        Sélectionnez un cours
                      </option>
                      {getAvailableCourses(field.value, index).map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name}
                        </option>
                      ))}
                    </select>



          {/* Champ pour le coefficient */}
          <Input
            type="number"
            placeholder="Coefficient"
            value={course.coefficient || ""}
            onChange={(e) =>
              form.setValue("courses", [
                ...field.value.slice(0, index),
                { ...course, coefficient: Number(e.target.value) || 0 },
                ...field.value.slice(index + 1),
              ])
            }
          />

          {/* Bouton pour supprimer un cours */}
          <Button
            type="button"
            onClick={() =>
              form.setValue(
                "courses",
                field.value.filter((_, i) => i !== index)
              )
            }
            variant="destructive"
          >
            <Trash size={16} />
          </Button>
        </div>
      ))}

      {/* Bouton pour ajouter un nouveau cours */}
      <Button
        type="button"
        onClick={() =>
          form.setValue("courses", [
            ...field.value,
            { courseId: "", coefficient: 0 },
          ])
        }
        variant="outline"
      >
        <PlusCircle size={16} className="mr-2" />
        Ajouter un cours
      </Button>

      <FormMessage />
    </FormItem>
  )}
/>




          <Button type="submit">Ajouter la Formation</Button>
        </form>
      </Form>
    </div>
  );
}
