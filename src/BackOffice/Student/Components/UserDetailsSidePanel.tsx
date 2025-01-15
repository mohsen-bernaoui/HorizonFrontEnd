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
  CalendarX,
  ClipboardList,
  CreditCard,
  EllipsisVertical,
  FileText,
  FolderOpen,
  Star,
  Trash2,
  User,
} from "lucide-react";

interface UserDetailsSidePanelProps {
  lastUpdated: string;
}

export function UserDetailsSidePanel({
  lastUpdated,
}: UserDetailsSidePanelProps) {
  return (
    <Card className="w-72 max-w-sm">
      <CardHeader>
        <CardTitle>Actions rapides</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button className="w-full flex items-center justify-start" variant="outline">
          <User className="mr-2 h-4 w-4" />
          Information Personnelles
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <CreditCard className="mr-2 h-4 w-4" />
          Facturation
        </Button>
        <Button className="w-full flex items-center justify-start" variant="outline">
          <ClipboardList className="mr-2 h-4 w-4" />
          Inscription
        </Button>
        <div className="w-full">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="w-full flex items-center justify-start" variant="outline">
                <FolderOpen className="mr-2 h-4 w-4" />
                Dossier académique
                <EllipsisVertical className="ml-auto" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full">
              <DropdownMenuItem>
                <CalendarX className="mr-2 h-4 w-4" />
                Absences
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Star className="mr-2 h-4 w-4" />
                Notes
              </DropdownMenuItem>
              <DropdownMenuItem>
                <FileText className="mr-2 h-4 w-4" />
                Bulletins
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Award className="mr-2 h-4 w-4" />
                Diplômes
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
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
