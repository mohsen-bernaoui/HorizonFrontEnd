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
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectItem, SelectContent, SelectTrigger } from "@/components/ui/select";
import { Trash, PlusCircle,Plus, ArrowLeft } from "lucide-react";


const formSchema = z.object({
   name: z.string().min(2, { message: "Le nom est requis" }),
    type: z.enum(['En ligne', 'Présentiel', 'Hybride']).default("Présentiel"),
    description: z.string().min(10, { message: "La description doit contenir au moins 10 caractères" }).optional(),
    level: z.string().min(2, { message: "Le niveau est requis" }),
    registrationFee: z.number().min(0, { message: "Frais d'inscription requis" }).nullable(),
    tuitionFee: z.number().min(0, { message: "Frais de scolarité requis" }).nullable(),  
    status: z.enum(["active", "suspended", "archived"]).default("active"),
    certificationProvided: z.boolean().optional(),
    language: z.enum(["Français", "Anglais", "Espagnol", "Arabe"]).default("Français"),
    prerequisites: z.string().optional(),
    startDate: z
    .string()
    .nullable()
    .optional()
    .refine((date) => {
      if (!date) return true;
      const parsedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return parsedDate >= today;
    }, {
      message: "La date de début doit être aujourd'hui ou une date future.",
    }),
  endDate: z
    .string()
    .nullable()
    .optional()
    .refine((date) => {
      if (!date) return true;
      const parsedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return parsedDate >= today;
    }
    , {
      message: "La date de fin doit être aujourd'hui ou une date future.",
    }),
    duration: z.number().optional().nullable().refine(value => value === null || value === undefined || value > 0, {
      message: 'La durée doit être supérieure à 0',
    }),
    maxStudents: z.number().optional().nullable().refine(value => value === null || value === undefined || value > 0, {
      message: 'Le nombre maximal d\'étudiants doit être supérieur à 0',
    }),
    courses: z.array(
      z.object({
        courseId: z.string().min(1, { message: "Course ID requis" }),
        coefficient: z.number().positive({ message: "Le coefficient doit être supérieur à zéro." }),
        courseName: z.string(),
      })
    ),
  }).superRefine((values, ctx) => {
    const start = new Date(values.startDate);
    const end = new Date(values.endDate);
  
    if (end < start) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "La date de fin doit être postérieure à la date de début.",
      });
    }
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
      type: "Présentiel",
      description: "",
      level: "",
      registrationFee: undefined,
      tuitionFee: undefined,
      status: "active",
      certificationProvided: false,
      language: "Français",
      startDate: null,
      endDate: null,
      duration: undefined,
      maxStudents: undefined,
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
      const initialCourses = formationData.courses.map(course => ({
        courseId: course.courseId,
        coefficient: course.coefficient || 1, // Valeur par défaut si non définie
        courseName: course.courseName || courses.find(c => c._id === course.courseId)?.name || "",
      }));
  
      form.reset({ ...formationData, courses: initialCourses });
    }
  }, [formationData, courses, form]);
  
  
  const handleCourseChange = (index, selectedCourseId) => {
    const selectedCourse = courses.find(course => course._id === selectedCourseId);
    
    if (selectedCourse) {
      const updatedCourses = form.getValues("courses").map((c, i) =>
        i === index
          ? {
              ...c,
              courseId: selectedCourseId, // Mettre à jour l'ID
              courseName: selectedCourse.name, // Mettre à jour le nom
            }
          : c
      );
  
      form.setValue("courses", updatedCourses, { shouldValidate: true });
    } else {
      console.warn("Cours non trouvé pour l'ID sélectionné :", selectedCourseId);
    }
  };
  
  

  const onSubmit = (values) => {
    const formattedStartDate = values.startDate
    ? new Date(values.startDate).toISOString()
    : null;  
  const formattedEndDate = values.endDate
    ? new Date(values.endDate).toISOString()
    : null;  
    const formattedCourses = values.courses.map((course) => ({
      courseId: course.courseId,
      courseName: courses.find((c) => c._id === course.courseId)?.name || "Unknown",
      coefficient: course.coefficient,
    }));

    const payload = {
      ...values,
      startDate: formattedStartDate,
      endDate: formattedEndDate,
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
        <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" >
        <div className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom de la formation<span className="text-red-500">*</span></FormLabel>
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
                  <FormLabel>
                    Type de formation <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Select
                      value={field.value || ""}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="text-black bg-white">
                        <span>{field.value || "Choisir un type"}</span>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="En ligne">En ligne</SelectItem>
                        <SelectItem value="Présentiel">Présentiel</SelectItem>
                        <SelectItem value="Hybride">Hybride</SelectItem>
                      </SelectContent>
                    </Select>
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
                <FormLabel>Description<span className="text-red-500">*</span></FormLabel>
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
            name="language"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Langue</FormLabel>
                <FormControl>
                  <Select
                    value={field.value} 
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="text-black bg-white">
                      <span>{field.value || "Choisir un type"}</span>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Français">Français</SelectItem>
                      <SelectItem value="Anglais">Anglais</SelectItem>
                      <SelectItem value="Espagnol">Espagnol</SelectItem>
                      <SelectItem value="Arabe">Arabe</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Durée</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Entrez la durée (en heures)"
                      value={field.value ?? ""}
                      onChange={(e) => {
                        let value = e.target.value ? parseFloat(e.target.value) : undefined;
                        if (value !== undefined && value > 0) {
                          field.onChange(value); 
                        } else {
                          field.onChange(undefined);
                        }
                      }}
                      onWheel={(e) => {
                        e.currentTarget.blur(); 
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="maxStudents"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre maximal d'étudiants</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Entrez le nombre maximal d'étudiants"
                      value={field.value ?? ""}
                      onChange={(e) => {
                        let value = e.target.value ? parseFloat(e.target.value) : undefined;
                        if (value !== undefined && value > 0) {
                          field.onChange(value); 
                        } else {
                          field.onChange(undefined);
                        }
                      }}
                      onWheel={(e) => {
                        e.currentTarget.blur(); 
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

        <div>
        <h2 className="font-bold mb-2">
  Cours associés<span className="text-red-500">*</span>
</h2>
{form.watch("courses")?.map((course, index) => (
  <div key={course.courseId || index} className="flex items-center gap-2 mb-2">
    {/* Sélection du cours */}
    <FormField
      control={form.control}
      name={`courses.${index}.courseId`}
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <Select
              className="border border-gray-300 rounded p-2"
              value={field.value || ""}
              onValueChange={(value) => {
                const updatedCourses = [...form.getValues("courses")];
                updatedCourses[index] = { ...updatedCourses[index], courseId: value };
                form.setValue("courses", updatedCourses);
              }}
            >
              <SelectTrigger className="text-black bg-white">
                <span>
                  {courses.find((c) => c._id === field.value)?.name || "Choisir un cours"}
                </span>
              </SelectTrigger>
              <SelectContent>
                {getAvailableCourses(form.getValues("courses")).map((availableCourse) => (
                  <SelectItem key={availableCourse._id} value={availableCourse._id}>
                    {availableCourse.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />

    {/* Coefficient */}
    <FormField
      control={form.control}
      name={`courses.${index}.coefficient`}
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <Input
              type="number"
              step="0.1"
              placeholder="Coefficient"
              value={course.coefficient || ""}
              onChange={(e) => {
                const value = Number(e.target.value);
                if (value >= 0) {
                  const updatedCourses = [...form.getValues("courses")];
                  updatedCourses[index] = { ...updatedCourses[index], coefficient: value };
                  form.setValue("courses", updatedCourses);
                }
              }}
              onWheel={(e) => {
                e.currentTarget.blur();
              }}
            />
          </FormControl>
        </FormItem>
      )}
    />

    {/* Bouton de suppression */}
    <Button
      type="button"
      variant="ghost"
      onClick={() => {
        const updatedCourses = form.getValues("courses").filter((_, i) => i !== index);
        form.setValue("courses", updatedCourses);
      }}
    >
      <Trash />
    </Button>
  </div>
))}

{/* Ajouter un nouveau cours */}
<Button
  type="button"
  onClick={() => {
    const coursesCopy = [...form.getValues("courses")];
    coursesCopy.push({ courseId: "", coefficient: 1 }); // Nouveau cours par défaut
    form.setValue("courses", coursesCopy);
  }}
>
  <PlusCircle className="mr-2" />
  Ajouter un cours
</Button>

          </div>
          </div>

          <div className="space-y-6">

          <FormField
            control={form.control}
            name="registrationFee"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Frais d'inscription<span className="text-red-500">*</span></FormLabel>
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
                <FormLabel>Frais de scolarité<span className="text-red-500">*</span></FormLabel>
                <FormControl>
                  <Input type="number" placeholder="Frais de scolarité" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

        <FormField
          control={form.control}
          name="startDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Date de début</FormLabel>
              <FormControl>
                <Input
                  type="date"
                  value={field.value ? field.value.split("T")[0] : ""} // Conversion en yyyy-MM-dd
                  onChange={(e) => {
                    field.onChange(e.target.value); // On enregistre la date au bon format
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="endDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Date de fin</FormLabel>
              <FormControl>
                <Input
                  type="date"
                  value={field.value ? field.value.split("T")[0] : ""} 
                  onChange={(e) => {
                    field.onChange(e.target.value); 
                  }}
                />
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
                <FormLabel>Niveau<span className="text-red-500">*</span></FormLabel>
                <FormControl>
                  <Input placeholder="Niveau" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="prerequisites"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Prérequis</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Entrez les prérequis"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
          control={form.control}
          name="certificationProvided"
          render={({ field }) => (
            <FormItem>
              <FormLabel >Certification Fournie</FormLabel>
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  style={{ marginLeft: "8px" }} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
       </div>
       </div>
       <div className="flex flex-col sm:flex-row gap-4 justify-between items-center p-5 w-full">
        <Button
          className="w-full sm:w-auto bg-gray-700 text-white hover:bg-gray-600 flex items-center gap-2"
          onClick={() => navigate("/formations")}
          variant="default"
        >
          <ArrowLeft className="h-5 w-5" /> Retour aux formations
        </Button>

        <Button
          className="w-full sm:w-auto bg-green-700 text-white hover:bg-green-600 flex items-center gap-2"
          type="submit"
          variant="default"
        >
          <Plus className="h-5 w-5" />Mettre à Jour la Formation
        </Button>
      </div>

        </form>
      </Form>
    </div>
  );
}
