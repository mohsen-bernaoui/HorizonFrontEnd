import React from "react";
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useFormations } from '@/hooks/useFormation'
import { useUnassignedStudents } from '@/hooks/useStudent'
import { Link, useNavigate } from 'react-router-dom';
import { MultiSelect } from "@/components/ui/multi-select";
import { useCreateClass } from '@/hooks/useClasse'
const formSchema = z.object({
    formationId: z.string().min(2, { message: "La formation est requise" }),
    level: z.string().nonempty("Le niveau est requis"),
    students: z.array(z.string()).min(1, "Veuillez sélectionner au moins un étudiant"),
    dateCreated: z.string().min(4, { message: "La date de création est requise" }),
});


export default function AjouterClasse() {
    const { data: formations, error, isLoading } = useFormations();
    const { data: Students } = useUnassignedStudents();
    const [localFilters, setLocalFilters] = React.useState({
        Students: [] // Initial empty array for the 'Students' filter
    });
    const handleFilterChange = (key: keyof typeof localFilters, value: string[]) => {
        setLocalFilters((prevFilters) => ({ ...prevFilters, [key]: value }));
    };

    const addClasseMutation = useCreateClass()
    const navigate = useNavigate();
    const currentYear = new Date().getFullYear();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {

            formationId: "",
            level: "",
            students: [],
            dateCreated: currentYear.toString(),
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {

        const formattedValues = {
            ...values,
            students: values.students.map(studentId => ({ studentId })), // Convertir en objets avec 'studentId'
        };
        console.log("Données envoyées à l'API :", formattedValues); // Debug

        addClasseMutation.mutate(formattedValues, {
            onSuccess: () => {
                form.reset();
                setTimeout(() => {
                    navigate('/Classe');
                }, 2000);
            },
            onError: (error) => {
                console.error("Erreur lors de l'ajout de la classe:", error.response?.data || error.message);
            },
        });
    }

    return (
        <div className="max-w-full mx-auto p-4 lg:p-6">
            <Link to="/Classe">
                <Button className="w-56" >Returne a la list</Button>
            </Link>
            <h1 className="text-2xl font-bold mb-4 lg:mb-6 text-center">Ajouter un classe</h1>

            <Form {...form} >
                <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 lg:gap-6 mt-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="students"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Étudiants</FormLabel>
                                    <MultiSelect
                                        options={Students?.map((student) => ({
                                            label: `${student?.personalInfo?.firstName} ${student?.personalInfo?.lastName}`,
                                            value: student._id,
                                        })) || []}
                                        value={field.value || []} // Lier la valeur du champ à react-hook-form
                                        onValueChange={(selected) => field.onChange(selected)} // Mettre à jour le champ
                                        placeholder="Sélectionnez les étudiants"
                                    />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="dateCreated"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>date de Creation </FormLabel>
                                    <FormControl>
                                        <Input  {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                    </div>
                    <div className='w-full flex justify-center items-center'>
                        <Button type="submit" className="w-1/6">Ajouter Classe</Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}

