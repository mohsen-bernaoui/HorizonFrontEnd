import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { statesOfTunisia } from "@/data/states-of-tunisia";
import { useGetUserById, useUpdateUser } from "@/hooks/useUser";
import { validateField_User_Edit } from "@/utils/validate-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getUserRole } from "@/utils/auth";
function UserEdit() {
  const navigate = useNavigate();
  const { username } = useParams<{ username: string }>();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: {
      city: "",
      state: "",
      zip: "",
    },
    gender: "",
    dob: "",
    role: "",
    status: "",
    archived: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  const userRole = getUserRole();

  const { data: user, error: userError } = useGetUserById(username);
  const {
    mutate: updateUser,
    isLoading: isUpdating,
    isError: updateError,
  } = useUpdateUser();

  useEffect(() => {
    if (user) {
      setFormData(user);
      setLoading(false);
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: validateField_User_Edit(name, value) });
  };

  const handleNestedChange = (e, field) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [field]: {
        ...prev[field],
        [name]: value,
      },
    }));
    setErrors({
      ...errors,
      [`${field}.${name}`]: validateField_User_Edit(`${field}.${name}`, value),
    });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: validateField_User_Edit(name, value) });
  };

  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (typeof value === "object") {
        Object.entries(value).forEach(([subKey, subValue]) => {
          const error = validateField_User_Edit(`${key}.${subKey}`, subValue);
          if (error) {
            newErrors[`${key}.${subKey}`] = error;
          }
        });
      } else {
        const error = validateField_User_Edit(key, value);
        if (error) {
          newErrors[key] = error;
        }
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        await updateUser({ username, updatedUser: formData });
        setSuccessMessage("Utilisateur mis à jour avec succès!");
        setTimeout(() => setSuccessMessage(""), 3000);
        setTimeout(() => navigate(`/profile-sub-admin/${username}`), 3000);
      } catch (error) {
        console.error(
          "Erreur lors de la mise à jour de l'utilisateur :",
          error
        );
      }
    }
  };

  const formatDate = (date) => {
    if (!date) return "";
    const d = new Date(date);
    return d.toISOString().split("T")[0];
  };

  if (loading) {
    return (
      <Card className="w-full max-w-4xl mx-auto my-8">
        <CardHeader>
          <Skeleton className="h-8 w-3/4" />
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-10 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (userError) {
    return (
      <Alert variant="destructive" className="w-full max-w-4xl mx-auto my-8">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Erreur</AlertTitle>
        <AlertDescription>
          Erreur lors de la récupération de l'utilisateur : {userError.message}
        </AlertDescription>
      </Alert>
    );
  }

  if (!user) {
    return (
      <Alert variant="destructive" className="w-full max-w-4xl mx-auto my-8">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Erreur</AlertTitle>
        <AlertDescription>Utilisateur non trouvé</AlertDescription>
      </Alert>
    );
  }

  return (
    <Card className="w-full max-w-4xl mx-auto my-8">
      <CardHeader>
        <div className="flex items-center space-x-4">
          <Avatar className="w-16 h-16">
            <AvatarImage
              src={`https://api.dicebear.com/6.x/initials/svg?seed=${formData.firstName} ${formData.lastName}`}
              alt={`${formData.firstName} ${formData.lastName}`}
            />
            <AvatarFallback>
              {formData.firstName[0]}
              {formData.lastName[0]}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl font-bold">
              Modifier l'utilisateur
            </CardTitle>
            <CardDescription>{formData.username}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {successMessage && (
          <Alert variant="success" className="mb-4">
            <AlertTitle>Succès</AlertTitle>
            <AlertDescription>{successMessage}</AlertDescription>
          </Alert>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
          <Tabs defaultValue="personal">
            <TabsList
              className={`grid w-full ${
                userRole === "admin" ? "grid-cols-2" : "grid-cols-1"
              }`}
            >
              <TabsTrigger value="personal">
                Informations Personnelles
              </TabsTrigger>
              {userRole === "admin" && (
                <TabsTrigger value="professional">
                  Informations Professionnelles
                </TabsTrigger>
              )}
            </TabsList>
            <TabsContent value="personal" className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="username">Nom d'utilisateur</Label>
                  <p
                    className="mt-1 text-gray-500"
                    id="username"
                    aria-describedby="username-description"
                  />
                  {formData.username}
                  {errors.username && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.username}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email">Adresse email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                  {errors.firstName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="lastName">Nom</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.lastName}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="phone">Numéro de téléphone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="gender">Genre</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) =>
                      handleSelectChange("gender", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez le genre" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mâle">Homme</SelectItem>
                      <SelectItem value="Femelle">Femme</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.gender && (
                    <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="dob">Date de naissance</Label>
                  <Input
                    id="dob"
                    name="dob"
                    type="date"
                    value={formatDate(formData.dob)}
                    onChange={handleChange}
                    required
                  />
                  {errors.dob && (
                    <p className="text-red-500 text-sm mt-1">{errors.dob}</p>
                  )}
                </div>
              </div>
              <div>
                <Label htmlFor="address.city">Ville</Label>
                <Input
                  id="address.city"
                  name="city"
                  value={formData.address.city}
                  onChange={(e) => handleNestedChange(e, "address")}
                  required
                />
                {errors["address.city"] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors["address.city"]}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="address.state">État</Label>
                <Select
                  value={formData.address.state}
                  onValueChange={(value) =>
                    handleNestedChange(
                      { target: { name: "state", value } },
                      "address"
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez l'état" />
                  </SelectTrigger>
                  <SelectContent>
                    {statesOfTunisia.map((state) => (
                      <SelectItem key={state.value} value={state.value}>
                        {state.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors["address.state"] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors["address.state"]}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="address.zip">Code postal</Label>
                <Input
                  id="address.zip"
                  name="zip"
                  value={formData.address.zip}
                  onChange={(e) => handleNestedChange(e, "address")}
                  required
                />
                {errors["address.zip"] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors["address.zip"]}
                  </p>
                )}
              </div>
            </TabsContent>
            {userRole === "admin" && (
              <TabsContent value="professional" className="space-y-4">
                <div>
                  <Label htmlFor="role">Rôle</Label>
                  <Select
                    value={formData.role}
                    onValueChange={(value) => handleSelectChange("role", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez le rôle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sub-admin">
                        Sous-administrateur
                      </SelectItem>
                      <SelectItem value="user">Utilisateur</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.role && (
                    <p className="text-red-500 text-sm mt-1">{errors.role}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="status">Statut</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) =>
                      handleSelectChange("status", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez le statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="actif">Actif</SelectItem>
                      <SelectItem value="inactif">Inactif</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.status && (
                    <p className="text-red-500 text-sm mt-1">{errors.status}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="Archived">Archive</Label>
                  <Select
                    value={formData.archived ? "true" : "false"}
                    onValueChange={(value) => {
                      handleSelectChange("Archived", value === "true");
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez l'archive" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="true">Archivé</SelectItem>
                      <SelectItem value="false">Non archivé</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.archived && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.archived}
                    </p>
                  )}
                </div>
              </TabsContent>
            )}
          </Tabs>
          <div className="flex justify-end space-x-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(`/profile-sub-admin/${username}`)}
            >
              Annuler
            </Button>
            <Button type="submit" disabled={isUpdating}>
              {isUpdating ? "Mise à jour..." : "Mettre à jour l'utilisateur"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default UserEdit;
