import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ClipboardList,
  CreditCard,
  Trash2,
  User,
} from "lucide-react";

interface UserDetailsSidePanelProps {
  lastUpdated: string;
  onButtonClick: (action: string) => void;
}

export function UserDetailsSidePanel({
  lastUpdated,
  onButtonClick,
}: UserDetailsSidePanelProps) {
  return (
    <Card className="w-72 max-w-sm">
      <CardHeader>
        <CardTitle>Actions rapides</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          className="w-full flex items-center justify-start"
          variant="outline"
          onClick={() => onButtonClick("personalInfo")}
        >
          <User className="mr-2 h-4 w-4" />
          Informations Personnelles
        </Button>
        <Button
          className="w-full flex items-center justify-start"
          variant="outline"
          onClick={() => onButtonClick("salary")}
        >
          <CreditCard className="mr-2 h-4 w-4" />
          Salaire
        </Button>
        <Button
          className="w-full flex items-center justify-start"
          variant="outline"
          onClick={() => onButtonClick("details")}
        >
          <ClipboardList className="mr-2 h-4 w-4" />
          Détails Enseignant
        </Button>
        <Button
          className="w-full flex items-center justify-start"
          variant="outline"
          onClick={() => onButtonClick("documents")}
        >
          <ClipboardList className="mr-2 h-4 w-4" />
          Documents
        </Button>
        <Button
          className="w-full flex items-center justify-start"
          variant="destructive"
          onClick={() => onButtonClick("delete")}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Supprimer
        </Button>
        <div className="text-sm text-muted-foreground">
          Crée le : {lastUpdated}
        </div>
      </CardContent>
    </Card>
  );
}
