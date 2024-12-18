import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Save, X } from "lucide-react";
import { z } from "zod";
import { useFormationById, useUpdateFormation } from "@/hooks/useFormation";
import { formatDate } from "@/utils/dateFormat";
import { FormationDetailsSidePanel } from "./Components/FormationDetailsSideBar";

const formSchema = z.object({
  name: z.string().min(2, { message: "Le titre doit contenir au moins 2 caractères" }),
  description: z.string().min(10, { message: "La description est requise" }),
  type: z.string().min(2, { message: "Le nom du formateur est requis" }),
});

export default function FormationDetails() {
  const { formationId } = useParams<{ formationId: string }>();
  const { data: formation, isLoading, isError } = useFormationById(formationId);
  const { mutate: editFormation } = useUpdateFormation(formationId);
  const [isEditing, setIsEditing] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      type:"",
      description: "",
    },
  });

  useEffect(() => {
    if (formation) {
      form.reset({
        name: formation.name || "",
        description: formation.description || "",
        type: formation.type || "",
      });
    }
  }, [formation, form]);

  const handleSave = async (values: z.infer<typeof formSchema>) => {
    setIsEditing(false);
    editFormation(values); 
  };

  const handleCancel = () => {
    form.reset(); 
    setIsEditing(false);
  };

  if (isLoading) {
    return <p>Chargement des détails de la formation...</p>;
  }

  if (isError) {
    return <p>Erreur lors du chargement des détails.</p>;
  }

  return (
    <div className="container mx-auto py-10 px-8">
      <h1 className="text-3xl font-bold mb-6">Détails de la formation</h1>
      <Card className="flex-grow">
        <CardHeader>
          <CardTitle>
            {isEditing ? "Modifier la formation" : "Informations sur la formation"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isEditing ? (
            <form onSubmit={form.handleSubmit(handleSave)}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label>Titre</Label>
                  <Input {...form.register("name")} placeholder="Titre de la formation" />
                </div>
                <div>
                  <Label>Durée (en heures)</Label>
                  <Input {...form.register("type")} placeholder="Ex: 40" />
                </div>
                <div className="col-span-2">
                  <Label>Description</Label>
                  <Textarea {...form.register("description")} placeholder="Description de la formation" />
                </div>
                {/* <div>
                  <Label>Formateur</Label>
                  <Input {...form.register("instructor")} placeholder="Nom du formateur" />
                </div> */}
              </div>
              <div className="mt-6 flex justify-end space-x-2">
                <Button type="submit" className="bg-green-500 hover:bg-green-600">
                  <Save className="mr-2 h-4 w-4" />
                  Enregistrer
                </Button>
                <Button onClick={handleCancel} variant="outline">
                  <X className="mr-2 h-4 w-4" />
                  Annuler
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div>
                <Label className="font-semibold">Titre</Label>
                <p>{formation?.name || "Non spécifié"}</p>
              </div>
              <div>
                <Label className="font-semibold">Type</Label>
                <p>{formation?.type ? `${formation.type}` : "Non spécifié"}</p>
              </div>
              <div>
                <Label className="font-semibold">Description</Label>
                <p>{formation?.description || "Non spécifiée"}</p>
              </div>
              {/* <div>
                <Label className="font-semibold">Formateur</Label>
                <p>{formation?.instructor || "Non spécifié"}</p>
              </div> */}
              <div className="mt-6 flex justify-end">
                <Button onClick={() => setIsEditing(true)} variant="outline">
                  Modifier
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <FormationDetailsSidePanel lastUpdated={formation?.lastUpdated ? formatDate(formation.lastUpdated) : "Inconnu"} />

    </div>
  );
}
