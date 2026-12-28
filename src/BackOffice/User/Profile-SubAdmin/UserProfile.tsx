import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Activity,
  MapPin,
  Calendar,
  Briefcase,
  Shield,
  Clock,
  Archive,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetUserById } from "@/hooks/useUser";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getUserName, getUserRole } from "@/utils/auth";
function UserProfile() {
  const username = getUserName();
  const navigate = useNavigate();

  const { data: user, isLoading, isError } = useGetUserById(username);

  // const archivedStatus = user.archived === "true" ? "Oui" : "Non";

  if (isLoading) {
    return (
      <Card className="w-full max-w-4xl mx-auto my-8">
        <CardHeader>
          <Skeleton className="h-8 w-3/4" />
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-16 w-16 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            </div>
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="w-full max-w-4xl mx-auto my-8">
        <CardContent className="text-center py-8">
          <p className="text-xl font-semibold">
            Erreur lors de la récupération des données utilisateur
          </p>
          <Button onClick={() => navigate("/List-Sub-Admin")} className="mt-4">
            Retour à la Liste
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!user) {
    return (
      <Card className="w-full max-w-4xl mx-auto my-8">
        <CardContent className="text-center py-8">
          <p className="text-xl font-semibold">Utilisateur non trouvé</p>
          <Button onClick={() => navigate("/List-Sub-Admin")} className="mt-4">
            Retour à la Liste
          </Button>
        </CardContent>
      </Card>
    );
  }

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    if (!dateString) return "—";
    return new Date(dateString).toLocaleDateString("fr-FR", options);
  };
  const userRole = getUserRole();
  return (
    <Card className="w-full max-w-4xl mx-auto my-8">
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between pb-6">
        <div className="flex items-center space-x-4">
          <Avatar className="w-20 h-20">
            <AvatarImage
              src={`https://api.dicebear.com/6.x/initials/svg?seed=${user.firstName} ${user.lastName}`}
              alt={`${user.firstName} ${user.lastName}`}
            />
            <AvatarFallback>
              {user.firstName[0]}
              {user.lastName[0]}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl font-bold">
              {user.firstName} {user.lastName}
            </CardTitle>
            <CardDescription>{user.email}</CardDescription>
            <Badge
              variant={user.status === "actif" ? "success" : "destructive"}
              className="mt-2"
            >
              {user.status === "actif" ? "Actif" : "Inactif"}
            </Badge>
          </div>
        </div>
        <div className="flex space-x-2 mt-4 md:mt-0">
        {userRole === "admin" && (  
            <Button onClick={() => navigate("/List-Sub-Admin")} variant="outline">
              Retour à la Liste
            </Button>
          )}
          <Button onClick={() => navigate(`/edit-sub-admin/${user.username}`)}>
            Modifier
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="personal" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="personal">
              Informations Personnelles
            </TabsTrigger>
            <TabsTrigger value="professional">
              Informations Professionnelles
            </TabsTrigger>
          </TabsList>
          <TabsContent value="personal">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 mt-6">
              <div className="flex items-center space-x-2 bg-muted p-3 rounded-md">
                <User className="h-5 w-5 text-primary" />
                <dt className="font-medium text-muted-foreground">
                  Nom d'utilisateur:
                </dt>
                <dd>{user.username}</dd>
              </div>
              <div className="flex items-center space-x-2 bg-muted p-3 rounded-md">
                <Phone className="h-5 w-5 text-primary" />
                <dt className="font-medium text-muted-foreground">
                  Téléphone:
                </dt>
                <dd>{user.phone}</dd>
              </div>
              <div className="flex items-center space-x-2 bg-muted p-3 rounded-md">
                <MapPin className="h-5 w-5 text-primary" />
                <dt className="font-medium text-muted-foreground">Adresse:</dt>
                <dd>{[user.address?.city, user.address?.state, user.address?.zip].filter(Boolean).join(", ") || "—"}</dd>
              </div>
              <div className="flex items-center space-x-2 bg-muted p-3 rounded-md">
                <Calendar className="h-5 w-5 text-primary" />
                <dt className="font-medium text-muted-foreground">
                  Date de Naissance:
                </dt>
                <dd>{formatDate(user.dob)}</dd>
              </div>
            </dl>
          </TabsContent>
          <TabsContent value="professional">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 mt-6">
            {userRole === "admin" && (  
              <div className="flex items-center space-x-2 bg-muted p-3 rounded-md">
                <Briefcase className="h-5 w-5 text-primary" />
                <dt className="font-medium text-muted-foreground">Rôle:</dt>
                <dd>{user.role}</dd>
              </div>
            )}
              <div className="flex items-center space-x-2 bg-muted p-3 rounded-md">
                <Clock className="h-5 w-5 text-primary" />
                <dt className="font-medium text-muted-foreground">
                  Date de Création:
                </dt>
                <dd>{formatDate(user.dateCreated)}</dd>
              </div>
              {userRole === "admin" && (  
              <div className="flex items-center space-x-2 bg-muted p-3 rounded-md">
                <Archive className="h-5 w-5 text-primary" />
                <dt className="font-medium text-muted-foreground">Archivé:</dt>
                <dd>{user.archived}</dd>
              </div>
            )}
            </dl>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

export default UserProfile;
