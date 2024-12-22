import { useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFormations } from "@/hooks/useFormation";
import { useAddTeacher } from "@/hooks/useTeacher";
import { useNavigate } from "react-router-dom";
import { statesOfTunisia } from "@/data/states-of-tunisia";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";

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
      .array(z.string())
      .min(1, { message: "Au moins une formation est requise" }),
    hireDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Format de date invalide" }),
  }),
});

export default function AjouterEnseignant() {
  const { data: formations, error, isLoading } = useFormations();
  const addTeachertMutation = useAddTeacher();
  const navigate = useNavigate();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      personalInfo: {
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        address: {
          city: "",
          zip: "",
          state: "",
        },
        phoneNumber: "",
        email: "",
      },
      employmentInfo: {
        formation: [],
        hireDate: "",
      },
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    addTeachertMutation.mutate(values, {
      onSuccess: () => {
        form.reset();
        setTimeout(() => {
          navigate("/Enseignant");
        }, 2000);
      },
      onError: (error) => {
        console.error("Erreur lors de l'ajout de l'enseignant:", error);
      },
    });
  }

  return (
    <div className="max-w-full mx-auto p-4 lg:p-6">
      <h1 className="text-2xl font-bold mb-4 lg:mb-6 text-center">
        Ajouter un Enseignant
      </h1>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid gap-4 lg:gap-6"
        >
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              name="employmentInfo.formation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Formations</FormLabel>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button type="button" className="w-full">
                        Sélectionnez les formations
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {isLoading && <p>Chargement des formations...</p>}
                      {error && <p>Erreur de chargement des formations</p>}
                      {formations?.map((formation) => (
                        <DropdownMenuCheckboxItem
                          key={formation._id}
                          checked={field.value.includes(formation._id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              field.onChange([...field.value, formation._id]);
                            } else {
                              field.onChange(
                                field.value.filter((id) => id !== formation._id)
                              );
                            }
                          }}
                        >
                          {formation.name}
                        </DropdownMenuCheckboxItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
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
          </div>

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
          <div className="w-full flex justify-center items-center">
            <Button type="submit" className="w-1/6">
              Ajouter l'Enseignant
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
