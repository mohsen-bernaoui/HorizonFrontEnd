import React, { useEffect, useState } from "react";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogHeader,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFormations } from "@/hooks/useFormation";
import { useCourses } from "@/hooks/useCourse";
import { statesOfTunisia } from "@/data/states-of-tunisia";
import { useParams } from "react-router-dom";
import { useEditTeacher, useGetTeacherById } from "@/hooks/useTeacher";

const formSchema = z.object({
  personalInfo: z.object({
    firstName: z
      .string()
      .min(2, { message: "Le prénom doit contenir au moins 2 caractères" }),
    lastName: z
      .string()
      .min(2, { message: "Le nom doit contenir au moins 2 caractères" }),
    dateOfBirth: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Format de date invalide" }),
    address: z.object({
      city: z.string().min(2, { message: "La ville est requise" }),
      zip: z.string().regex(/^\d{4}$/, { message: "Code postal invalide" }),
      state: z.string().min(2, { message: "Le département est requis" }),
    }),
    phoneNumber: z.string().regex(/^(?:\+?[0-9]{1,4})?[1-9][0-9]{7,}$/, {
      message: "Numéro de téléphone invalide",
    }),
    email: z.string().email({ message: "Adresse e-mail invalide" }),
  }),
  employmentInfo: z.object({
    formation: z
      .string()
      .min(1, { message: "Au moins une formation est requise" }),
    course: z.string().min(1, { message: "Au moins une matiere est requise" }),
    hireDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Format de date invalide" }),
    employmentType: z.enum(
      [
        "Temps Plein",
        "Temps Partiel",
        "Contractuel",
        "Saisonnier",
        "Stagiaire",
        "Freelance",
      ],
      { message: "Type d'emploi invalide" }
    ),
  }),
  salaryInfo: z.object({
    hourlyRate: z
      .number()
      .positive({ message: "Le taux horaire doit être positif" })
      .optional(),
    workHours: z
      .number()
      .int({ message: "Le nombre d'heures doit être un entier" })
      .positive({ message: "Les heures doivent être positives" })
      .optional(),
  }),
});
const UpdateTeacherModal = ({ isOpen, onClose }) => {
  const { userId } = useParams();
  const { data: teacher } = useGetTeacherById(userId);
  const [teacherData, setTeacherData] = useState(null);
  const { data: formations, error, isLoading } = useFormations();
  const {
    data: courses,
    error: errorCourses,
    isLoading: isLoadingCourses,
  } = useCourses();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      personalInfo: {
        firstName: undefined,
        lastName: undefined,
        dateOfBirth: undefined,
        address: {
          city: undefined,
          zip: undefined,
          state: undefined,
        },
        phoneNumber: undefined,
        email: undefined,
      },
      employmentInfo: {
        formation: undefined,
        course: undefined,
        hireDate: undefined,
        employmentType: undefined,
      },
      salaryInfo: {
        hourlyRate: undefined,
        workHours: undefined,
      },
    },
    shouldUnregister: true,
    shouldFocusError: true,
  });

  useEffect(() => {
    if (teacher) {
      setTeacherData(teacher);
    }
  }, [teacher]);
  useEffect(() => {
    if (teacherData) {
      console.log("teacher", teacherData)
      form.reset({
        personalInfo: {
          firstName: teacherData?.personalInfo?.firstName || undefined,
          lastName: teacherData?.personalInfo?.lastName || undefined,
          dateOfBirth: teacherData?.personalInfo?.dateOfBirth
            ? new Date(teacherData?.personalInfo?.dateOfBirth).toISOString().split("T")[0]
            : undefined,
          address: {
            city: teacherData?.personalInfo?.address.city || undefined,
            zip: teacherData?.personalInfo?.address.zip || undefined,
            state: teacherData?.personalInfo?.address.state || undefined,
          },
          phoneNumber: teacherData?.personalInfo?.phoneNumber || undefined,
          email: teacherData?.personalInfo?.email || undefined,
        },
        employmentInfo: {
          formation: teacherData?.employmentInfo?.formation?._id || undefined,
          course: teacherData?.employmentInfo?.course?._id || undefined,
          hireDate: teacherData?.employmentInfo?.hireDate
            ? new Date(teacherData?.employmentInfo?.hireDate).toISOString().split("T")[0]
            : undefined,
          employmentType: teacher.employmentInfo.employmentType || undefined,
        },
        salaryInfo: {
          hourlyRate: teacherData?.salaryInfo?.hourlyRate || undefined,
          workHours: teacherData?.salaryInfo?.workHours || undefined,
        },
      });
    }
  }, [teacherData, form]);
  const { mutateAsync } = useEditTeacher(teacher?._id);

  function onSubmit(values: z.infer<typeof formSchema>) {
    
    console.log("values",values);

    const updatedTeacherData = {
        personalInfo: values.personalInfo,
        employmentInfo: values.employmentInfo,
        salaryInfo: values.salaryInfo,
      };
    
      mutateAsync(updatedTeacherData)
        .then(() => {
          onClose(); 
        })
        .catch((error) => {
          console.error("Error updating teacher:", error);
        });
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl mx-auto p-6 rounded-lg shadow-lg border border-gray-200 bg-white">
        <DialogTitle>
          <h2 className="text-xl font-bold text-gray-800">Mettre a Jour</h2>
        </DialogTitle>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            <div className="space-y-6 border-r border-gray-200 pr-4">
              <h2 className="text-lg font-semibold">
                Informations Personnelles
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="personalInfo.firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prénom</FormLabel>
                      <FormControl>
                        <Input placeholder="Prénom" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="personalInfo.lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom</FormLabel>
                      <FormControl>
                        <Input placeholder="Nom" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="personalInfo.dateOfBirth"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date de Naissance</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="personalInfo.phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Numéro de Téléphone</FormLabel>
                    <FormControl>
                      <Input placeholder="0612345678" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="personalInfo.email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Adresse E-mail</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="jean.dupont@example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="personalInfo.address.state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Province</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez votre province" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {statesOfTunisia?.map((state) => (
                            <SelectItem key={state.value} value={state.value}>
                              {state.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="personalInfo.address.city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ville</FormLabel>
                      <FormControl>
                        <Input placeholder="Paris" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="personalInfo.address.zip"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Code Postal</FormLabel>
                      <FormControl>
                        <Input placeholder="0000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <div className="space-y-6 pl-4">
              <h2 className="text-lg font-semibold">
                Informations Professionnelles
              </h2>
              <FormField
                control={form.control}
                name="employmentInfo.formation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Formation</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez une formation" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {isLoading && (
                          <SelectItem disabled>Chargement...</SelectItem>
                        )}
                        {error && (
                          <SelectItem disabled>Erreur de chargement</SelectItem>
                        )}
                        {formations?.map((formation) => (
                          <SelectItem key={formation._id} value={formation._id}>
                            {formation.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="employmentInfo.course"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Matiere</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez une matiere" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {isLoadingCourses && (
                          <SelectItem disabled>Chargement...</SelectItem>
                        )}
                        {errorCourses && (
                          <SelectItem disabled>Erreur de chargement</SelectItem>
                        )}
                        {courses?.map((course) => (
                          <SelectItem key={course._id} value={course._id}>
                            {course.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="employmentInfo.hireDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date d'embauche</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="employmentInfo.employmentType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type d'Emploi</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un type d'emploi" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Temps Plein">Temps Plein</SelectItem>
                        <SelectItem value="Temps Partiel">
                          Temps Partiel
                        </SelectItem>
                        <SelectItem value="Contractuel">Contractuel</SelectItem>
                        <SelectItem value="Saisonnier">Saisonnier</SelectItem>
                        <SelectItem value="Stagiaire">Stagiaire</SelectItem>
                        <SelectItem value="Freelance">Freelance</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="salaryInfo.hourlyRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Taux Horaire</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Exemple: 30"
                          {...field}
                          // Ensure the value is treated as a number
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(Number(e.target.value))
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="salaryInfo.workHours"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Heures de Travail</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Exemple: 40"
                          {...field}
                          // Ensure the value is treated as a number
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(Number(e.target.value))
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="col-span-1 lg:col-span-2 flex justify-center items-center mt-6">
              <Button type="submit" className="w-1/6">
                Mettre à Jour
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateTeacherModal;
