import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CalendarFold,
  Eye,
  Trash2,
  UsersRound,
} from "lucide-react";

interface ClasseDetailsSidePanelProps {
  lastUpdated: string;
  onButtonClick: (action: string) => void;
}

export function ClasseDetailsSidePanel({
  lastUpdated,
  onButtonClick,
}: ClasseDetailsSidePanelProps) {
  return (
    <Card className="w-72 max-w-sm">
      <CardHeader>
        <CardTitle>Actions rapides</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button 
        className="w-full flex items-center justify-start" 
        variant="outline"
        onClick={() => onButtonClick("Detailclasse")}>
          <Eye className="mr-2 h-4 w-4" />
          Detail de classe
        </Button>
        <Button 
        className="w-full flex items-center justify-start" 
         variant="outline"
         onClick={() => onButtonClick("etudentaffecté")}>
          <UsersRound className="mr-2 h-4 w-4" />
          Les etudent affecté
        </Button>
        <Button 
        className="w-full flex items-center justify-start" 
        variant="outline"
        onClick={() => onButtonClick("emploidutemps")}>
          <CalendarFold  className="mr-2 h-4 w-4" />
          L'emploi du temps
        </Button>
        
        <Button className="w-full flex items-center justify-start" variant="destructive">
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
