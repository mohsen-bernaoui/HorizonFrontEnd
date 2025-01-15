import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, } from "@/components/ui/card";
import {
  CreditCard,
  Award,
  GraduationCap,
  History,
  Users,
  CalendarDays,
  Globe,
} from "lucide-react";
import { useFormationById } from "@/hooks/useFormation";  

interface FormationDetailsSidePanelProps {
  formationId: string;
}

export function FormationDetailsSidePanel({
  formationId,
}: FormationDetailsSidePanelProps) {
  const { data: formation, isLoading, isError } = useFormationById(formationId);

  if (isLoading) {
    return <div>Chargement...</div>;
  }

  if (isError) {
    return <div>Erreur lors de la récupération des détails de la formation.</div>;
  }

  return (
    <Card className="w-72 max-w-sm">
      <CardHeader>
        <CardTitle>Détails de la Formation</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button className="w-full flex items-center justify-start" variant="outline">
          <GraduationCap className="mr-2 h-4 w-4" />
          Niveau: {formation.level || "Non spécifié"}
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <History className="mr-2 h-4 w-4" />
          Durée: {formation?.duration || "Non spécifié"}
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <Users className="mr-2 h-4 w-4" />
          Nombre max: {formation?.maxStudents || "Non spécifié"}
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <CreditCard className="mr-2 h-4 w-4" />
          Frais d'inscription: {formation?.registrationFee || "Non spécifié"}D
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <CreditCard className="mr-2 h-4 w-4" />
          Frais de scolarité: {formation?.tuitionFee|| "Non spécifié"}D
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <CalendarDays className="mr-2 h-4 w-4" />
          Date début:{" "}
          {formation?.startDate
            ? new Date(formation.startDate).toLocaleDateString("fr-FR")
            : "Non spécifié"}
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <CalendarDays className="mr-2 h-4 w-4" />
          Date fin:{" "}
          {formation?.endDate
            ? new Date(formation.endDate).toLocaleDateString("fr-FR")
            : "Non spécifié"}
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <Globe className="mr-2 h-4 w-4" />
         Langue: {formation?.language|| "Non spécifié"}
        </Button>
        <div className="w-full">
          <Button
            className={`w-full flex items-center justify-start ${
              formation?.certificationProvided ? "bg-green-500 text-white" : "bg-red-500 text-white"
            }`}
          >
            <Award className="mr-2 h-4 w-4" />
            {formation?.certificationProvided ? "Certification fournie" : "Pas de certification"}
          </Button>
        </div>

      </CardContent>
    </Card>
  );
}
