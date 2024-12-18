import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useAddCourse } from "@/hooks/useCourse"; 
import { useNavigate } from "react-router-dom";
import { Plus, ArrowLeft } from "lucide-react"; 

const formSchema = z.object({
  name: z.string().min(2, { message: "Le nom du cours est requis" }),
  description: z.string().min(10, { message: "La description doit contenir au moins 10 caractères" }),
});

export default function AddCourse() {
  const addCourseMutation = useAddCourse();
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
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
                  <Input placeholder="Description" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            {/* Bouton de retour */}
            <Button
              className="bg-gray-700 text-white hover:bg-gray-600 flex items-center gap-2"
              onClick={() => navigate("/courses")}
              variant="default"
            >
              <ArrowLeft className="h-5 w-5" /> Retour aux Cours
            </Button>

            {/* Bouton d'ajout */}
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
