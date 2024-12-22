import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "react-router-dom";
import { calculateAge } from "@/utils/calculateAge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserCircle, Save, X, Trash2 } from "lucide-react";
import { UserDetailsSidePanel } from "./Components/UserDetailsSidePanel";
import { useEditTeacher, useGetTeacherById } from "@/hooks/useTeacher";
import { formatDate } from "@/utils/dateFormat";
import { statesOfTunisia } from "@/data/states-of-tunisia";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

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
    phoneNumber: z
            .string()
            .regex(/^(?:\+?[0-9]{1,4})?[1-9][0-9]{7,}$/, {
            message: "Numéro de téléphone invalide",
        }),
    email: z.string().email({ message: "Adresse e-mail invalide" }),
  }),
});
export default function TeacherDetails() {
  const { userId } = useParams(); // Fetch ID from the URL
  const { data: user, isLoading, isError } = useGetTeacherById(userId);
  console.log(user);
  const { mutate: editTeacher } = useEditTeacher(userId);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(null);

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
    },
  });
  useEffect(() => {
    if (user && user.personalInfo?.dateOfBirth) {
      const formattedDate = new Date(user.personalInfo.dateOfBirth);
      
      // Check if the date is valid
      if (!isNaN(formattedDate.getTime())) {
        form.reset({
          personalInfo: {
            firstName: user.personalInfo.firstName || "",
            lastName: user.personalInfo.lastName || "",
            dateOfBirth: formattedDate.toISOString().split("T")[0] || "",
            address: {
              city: user.personalInfo.address.city || "",
              zip: user.personalInfo.address.zip || "",
              state: user.personalInfo.address.state || "",
            },
            phoneNumber: user.personalInfo.phoneNumber || "",
            email: user.personalInfo.email || "",
          },
        });
      } else {
        console.error("Invalid date format:", user.personalInfo.dateOfBirth);
      }
    }
  }, [user, form]);
  

  useEffect(() => {
    if (user) {
      setEditedUser(user);
    }
  }, [user]);

  const handleSave = async (values: z.infer<typeof formSchema>) => {
    // Call the editTeacher mutation to save the user data
    setIsEditing(false);
    editTeacher(values);
  };

  const handleCancel = () => {
    form.reset(); // Revert to the original data
    setIsEditing(false);
  };

  // const handleDelete = () => {
  //   if (
  //     window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")
  //   ) {
  //     console.log("Deleting user:", user.id);
  //   }
  // };

  if (isLoading) {
    return <p>Chargement des données de l'utilisateur...</p>;
  }

  if (isError) {
    return <p>Une erreur est survenue lors du chargement des données.</p>;
  }

  return (
    <div className="container mx-auto py-10 px-8">
      <h1 className="text-3xl font-bold mb-6">Détails de l'utilisateur</h1>
      <div className="flex flex-col lg:flex-row gap-6">
        <Card className="flex-grow sm:w-full w-72">
          <CardHeader>
            <CardTitle className="flex items-center">
              <UserCircle className="mr-2 h-6 w-6" />
              Informations personnelles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold">
                {editedUser?.personalInfo?.firstName}{" "}
                {editedUser?.personalInfo?.lastName}
              </h2>
              <p className="text-muted-foreground">
                {editedUser?.personalInfo?.dateOfBirth
                  ? `${calculateAge(editedUser?.personalInfo?.dateOfBirth)} ans`
                  : ""}{" "}
                | {editedUser?.personalInfo?.email}
              </p>
            </div>
            <div>
              {isEditing ? (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleSave)}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                                  <SelectItem
                                    key={state.value}
                                    value={state.value}
                                  >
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

                    <div className="mt-6 flex justify-end space-x-2">
                      <>
                        <Button
                          type="submit"
                          className="bg-green-500 hover:bg-green-600"
                        >
                          <Save className="mr-2 h-4 w-4" />
                          Enregistrer
                        </Button>
                        <Button onClick={handleCancel} variant="outline">
                          <X className="mr-2 h-4 w-4" />
                          Annuler
                        </Button>
                      </>
                    </div>
                  </form>
                </Form>
              ) : (
                <div>
                  <div className="grid grid-cols-1 space-y-1 sm:grid-cols-2 gap-6">
                    <div>
                      <Label className="font-semibold">Prénom</Label>
                      <p>
                        {editedUser?.personalInfo?.firstName || "Non spécifié"}
                      </p>
                    </div>
                    <div>
                      <Label className="font-semibold">Nom</Label>
                      <p>
                        {editedUser?.personalInfo?.lastName || "Non spécifié"}
                      </p>
                    </div>
                    <div>
                      <Label className="font-semibold">Date de Naissance</Label>
                      <p>
                        {editedUser?.personalInfo?.dateOfBirth
                          ? formatDate(editedUser?.personalInfo?.dateOfBirth)
                          : "Non spécifié"}
                      </p>
                    </div>
                    <div>
                      <Label className="font-semibold">Numéro de Téléphone</Label>
                      <p>
                        {editedUser?.personalInfo?.phoneNumber ||
                          "Non spécifié"}
                      </p>
                    </div>
                    <div>
                      <Label className="font-semibold">Adresse E-mail</Label>
                      <p>{editedUser?.personalInfo?.email || "Non spécifié"}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Province</Label>
                      <p>
                        {editedUser?.personalInfo?.address?.state ||
                          "Non spécifié"}
                      </p>
                    </div>
                    <div>
                      <Label className="font-semibold">Ville</Label>
                      <p>
                        {editedUser?.personalInfo?.address?.city ||
                          "Non spécifié"}
                      </p>
                    </div>
                    <div>
                      <Label className="font-semibold">Code Postal</Label>
                      <p>
                        {editedUser?.personalInfo?.address?.zip ||
                          "Non spécifié"}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-end space-x-2">
                    <Button onClick={() => setIsEditing(true)}>Modifier</Button>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-6 flex justify-end space-x-2"></div>
          </CardContent>
        </Card>
        <UserDetailsSidePanel
          lastUpdated={formatDate(user?.dateCreated) || "Inconnu"}
        />
      </div>
    </div>
  );
}
