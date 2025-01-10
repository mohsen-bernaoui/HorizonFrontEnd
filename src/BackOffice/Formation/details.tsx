import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { z } from "zod";
import { useFormationById, useUpdateFormation } from "@/hooks/useFormation";
import { FormationDetailsSidePanel } from "./Components/FormationDetailsSideBar";
import { BadgeCheck,BadgeAlert,ArchiveRestore} from "lucide-react";
import { Tooltip,TooltipTrigger,TooltipContent } from "@/components/ui/tooltip";

const formSchema = z.object({
  name: z.string().min(2, { message: "Le titre doit contenir au moins 2 caractères" }),
  description: z.string().min(10, { message: "La description est requise" }),
  type: z.string().min(2, { message: "Le type est requis" }),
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
      type: "",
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
      <div className="flex flex-col md:flex-row gap-4">
        {/* Carte principale à gauche */}
        <Card className="flex-grow md:w-2/3">
  <CardHeader>
  <div className="flex items-center space-x-3">
      <CardTitle className="text-2xl font-bold text-gray-800">
        {formation?.name || "Non spécifié"}
      </CardTitle>
      {formation?.status && (
        <span className="flex items-center">
           <Tooltip>
          <TooltipTrigger asChild>
              {formation.status === "active" && (
                <BadgeCheck className="text-green-500 w-6 h-6" title="Active" />
              )}
          </TooltipTrigger>
           <TooltipContent side="top" className="text-white bg-gray-800">
                             Formation Active
          </TooltipContent>
          </Tooltip>

          <Tooltip>
          <TooltipTrigger asChild>
              {formation.status === "suspended" && (
                <BadgeAlert className="text-yellow-500 w-6 h-6" title="Suspended" />
              )}
          </TooltipTrigger>
           <TooltipContent side="top" className="text-white bg-gray-800">
                             Formation Suspendu
          </TooltipContent>
          </Tooltip>

          <Tooltip>
          <TooltipTrigger asChild>
              {formation.status === "archived" && (
                <ArchiveRestore className="text-gray-500 w-6 h-6" title="Archived" />
              )}
          </TooltipTrigger>
           <TooltipContent side="top" className="text-white bg-gray-800">
                             Formation Archivé
          </TooltipContent>
          </Tooltip>
          
        </span>
      )}
    </div>
    <p className="text-sm text-gray-500">
      {formation?.dateCreated
        ? `Créée le ${new Date(formation.dateCreated).toLocaleDateString("fr-FR")}`
        : "Date de création non spécifiée"}
    </p>
  </CardHeader>
  <CardContent>
    <div className="space-y-4">
      <div>
        <Label className="font-semibold">Type</Label>
        <p>{formation?.type || "Non spécifié"}</p>
      </div>
      <div>
        <Label className="font-semibold">Description</Label>
        <p>{formation?.description || "Non spécifiée"}</p>
      </div>
      <div>
        <Label className="font-semibold">Conditions préalables</Label>
        <p>{formation?.prerequisites || "Non spécifiée"}</p>
      </div>

      {/* Liste des cours */}
      <div className="mt-6">
        <Label className="font-semibold text-gray-700 text-lg mb-4 block">
          Liste des cours
        </Label>
        {formation?.courses?.length > 0 ? (
          <div className="space-y-4">
            {formation.courses.map((course, index) => (
              <div
                key={index}
                className="flex items-center p-4 bg-white border rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center mr-4">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-800">
                    {course.courseName || "Non spécifié"}
                  </h3>
                  <p className="text-xs text-gray-600">
                    Coefficient : {course.coefficient || "Non spécifié"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 mt-2">Aucun cours associé</p>
        )}
      </div>

      <div className="mt-6 flex justify-end">
        <Button onClick={() => setIsEditing(true)} variant="outline">
          Modifier
        </Button>
      </div>
    </div>
  </CardContent>
</Card>
        {/* Carte secondaire à droite */}
  
        <FormationDetailsSidePanel formationId={formationId!} />
     
      </div>
    </div>
  );
}
