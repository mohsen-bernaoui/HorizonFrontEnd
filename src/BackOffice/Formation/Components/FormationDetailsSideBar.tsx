import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CalendarX,
  ClipboardList,
  CreditCard,
  FileText,
  FolderOpen,
  Award,
  Star,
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
          <ClipboardList className="mr-2 h-4 w-4" />
          {formation?.name}
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <CalendarX className="mr-2 h-4 w-4" />
          Type: {formation?.type}
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <CreditCard className="mr-2 h-4 w-4" />
          Frais d'inscription: {formation?.registrationFee} €
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <CreditCard className="mr-2 h-4 w-4" />
          Frais de scolarité: {formation?.tuitionFee} €
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <Star className="mr-2 h-4 w-4" />
          Niveau: {formation?.level}
        </Button>
        <div className="w-full">
          <Button className="w-full flex items-center justify-start" variant="outline">
            <FolderOpen className="mr-2 h-4 w-4" />
            Description
          </Button>
          <p className="text-sm text-gray-600 mt-2">{formation?.description}</p>
        </div>
        <div className="w-full">
          <Button className="w-full flex items-center justify-start" variant="destructive">
            <Award className="mr-2 h-4 w-4" />
            Diplômes
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
