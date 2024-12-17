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
import { useGetClasseById, useEditClass } from "@/hooks/useClasse";
// import { formatDate } from "@/utils/dateFormat";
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
    formationId: z.string().min(2, { message: "La formation est requise" }),
    level: z.string().nonempty("Le niveau est requis"),
    // students: z.array(z.string()).min(1, "Veuillez sélectionner au moins un étudiant"),
    dateCreated: z.string().min(4, { message: "La date de création est requise" }),
});

export default function UserDetails() {
    const { ClasseId } = useParams(); // Fetch ID from the URL
    const { data: classe, isLoading, isError } = useGetClasseById(ClasseId);
    const { mutate: editClasse } = useEditClass(ClasseId);
    const [isEditing, setIsEditing] = useState(false);
    const [editedclasse, setEditedclase] = useState(null);
    const { data: formations, error, isLoading } = useFormations();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {

            formationId: "",
            level: "",
            dateCreated: currentYear.toString(),
        },
    });
    useEffect(() => {
        if (classe) {
            setEditedclase(classe);

            form.reset({

                formationId: classe.formationId || "",
                level: classe.level || "",



            });
        }
    }, [classe, form]);

    useEffect(() => {
        if (classe) {
            setEditedclasse(classe);
        }
    }, [classe]);

    const handleSave = async (values: z.infer<typeof formSchema>) => {
        // Call the editStudent mutation to save the user data
        setIsEditing(false);
        editClasse(values);
    };

    const handleCancel = () => {
        form.reset(); // Revert to the original data
        setIsEditing(false);
    };
    if (isLoading) {
        return <p>Chargement des données de l'utilisateur...</p>;
    }

    if (isError) {
        return <p>Une erreur est survenue lors du chargement des données.</p>;
    }

    return (
        <div className="container mx-auto py-10 px-8">
            <h1 className="text-3xl font-bold mb-6">Détails de classe</h1>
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
                                {editedclasse?.formationId}{" "}

                            </h2>
                            <p className="text-muted-foreground">
                                {editedclasse?.level}{" "}
                                |
                            </p>
                        </div>
                        <div>
                            {isEditing ? (
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(handleSave)}>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name="level"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>level</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="1 2 3" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="formationId"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Formation</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger>
                                                                    <SelectValue placeholder="Sélectionnez une formation" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                {isLoading && <SelectItem disabled>Chargement...</SelectItem>}
                                                                {error && <SelectItem disabled>Erreur de chargement</SelectItem>}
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
                                                {editedclasse?.level || "Non spécifié"}
                                            </p>
                                        </div>
                                        <div>
                                            <Label className="font-semibold">Nom</Label>
                                            <p>
                                                {editedclasse?.formationId || "Non spécifié"}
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
                {/* <UserDetailsSidePanel
                    lastUpdated={
                        classe?.dateCreated && !isNaN(new Date(classe.dateCreated).getTime())
                            ? formatDate(classe.dateCreated)
                            : "Inconnu"
                    }
                /> */}
            </div>
        </div>
    );
}
