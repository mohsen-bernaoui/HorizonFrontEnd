import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Award,
  CalendarFold,
  CalendarX,
  ClipboardList,
  CreditCard,
  EllipsisVertical,
  Eye,
  FileText,
  FolderOpen,
  Star,
  Trash2,
  User,
  UsersRound,
} from "lucide-react";

interface UserDetailsSidePanelProps {
  lastUpdated: string;
}

export function ClasseDetailsSidePanel({
  lastUpdated,
}: UserDetailsSidePanelProps) {
  return (
    <Card className="w-72 max-w-sm">
      <CardHeader>
        <CardTitle>Actions rapides</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button className="w-full flex items-center justify-start" variant="outline">
          <Eye className="mr-2 h-4 w-4" />
          Detail de classe
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <UsersRound className="mr-2 h-4 w-4" />
          Les etudent affecté
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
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
