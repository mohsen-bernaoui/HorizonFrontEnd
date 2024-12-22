import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import ProgressBar from "./progress-bar";
import { validateField_Create_Sub_Admin } from "@/utils/validate-form";
import { statesOfTunisia } from "@/data/states-of-tunisia";

function CreateSubAdmin() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    city: "",
    state: "",
    zip: "",
    genre: "",
    phone: "",
    dob: "",
  });

  const [formErrors, setFormErrors] = useState({
    username: null,
    email: null,
    password: null,
    confirmPassword: null,
    firstName: null,
    lastName: null,
    city: null,
    state: null,
    zip: null,
    genre: null,
    phone: null,
    dob: null,
  });

  const steps = [
    "Étape 1: Acount personnelles",
    "Étape 2: Informations personnelles",
  ];

  const genreOptions = [
    { value: "Mâle", label: "Mâle" },
    { value: "Femelle", label: "Femelle" },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    const error = validateField_Create_Sub_Admin(
      name,
      value,
      formData.password
    );
    setFormErrors({
      ...formErrors,
      [name]: error,
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });

    const error = validateField_Create_Sub_Admin(name, value);
    setFormErrors({
      ...formErrors,
      [name]: error,
    });
  };

  const validateStep = () => {
    const stepFields =
      currentStep === 0
        ? ["username", "email", "password", "confirmPassword"]
        : ["firstName", "lastName", "city", "state", "zip", "genre", "dob"];

    const newErrors = { ...formErrors };
    let hasError = false;

    stepFields.forEach((field) => {
      const error = validateField_Create_Sub_Admin(
        field,
        formData[field],
        formData.password
      );
      if (error) {
        hasError = true;
        newErrors[field] = error;
      }
    });

    setFormErrors(newErrors);
    return !hasError;
  };

  const nextStep = () => {
    if (validateStep()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => setCurrentStep(currentStep - 1);

  const handleSubmit = async () => {
    if (!validateStep()) return;

    // Final validation for all fields
    const finalErrors = { ...formErrors };
    let hasError = false;

    Object.keys(formData).forEach((field) => {
      const error = validateField_Create_Sub_Admin(
        field,
        formData[field],
        formData.password
      );
      if (error) {
        hasError = true;
        finalErrors[field] = error;
      }
    });

    setFormErrors(finalErrors);

    if (hasError) return;

    try {
      // Implement form submission logic here
      console.log("Form submitted:", formData);
      // navigate("/admin/Utilisateurs");
    } catch (error) {
      console.error("Submission failed:", error);
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto mt-20">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">
          Ajouter un SubAdmin
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ProgressBar steps={steps} currentStep={currentStep} />

        {currentStep === 0 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="username">Nom d&apos;utilisateur</Label>
                <Input
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className={formErrors.username ? "border-red-500" : ""}
                />
                {formErrors.username && (
                  <p className="text-red-500 text-sm">{formErrors.username}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={formErrors.email ? "border-red-500" : ""}
                />
                {formErrors.email && (
                  <p className="text-red-500 text-sm">{formErrors.email}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={formErrors.password ? "border-red-500" : ""}
                />
                {formErrors.password && (
                  <p className="text-red-500 text-sm">{formErrors.password}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmer Mot de passe</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={formErrors.confirmPassword ? "border-red-500" : ""}
                />
                {formErrors.confirmPassword && (
                  <p className="text-red-500 text-sm">
                    {formErrors.confirmPassword}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Prénom</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={formErrors.firstName ? "border-red-500" : ""}
                />
                {formErrors.firstName && (
                  <p className="text-red-500 text-sm">{formErrors.firstName}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nom</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={formErrors.lastName ? "border-red-500" : ""}
                />
                {formErrors.lastName && (
                  <p className="text-red-500 text-sm">{formErrors.lastName}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">Ville</Label>
                <Input
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className={formErrors.city ? "border-red-500" : ""}
                />
                {formErrors.city && (
                  <p className="text-red-500 text-sm">{formErrors.city}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">État</Label>
                <Select
                  name="state"
                  value={formData.state}
                  onValueChange={(value) => handleSelectChange("state", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner l'état" />
                  </SelectTrigger>
                  <SelectContent>
                    {statesOfTunisia.map((state) => (
                      <SelectItem key={state.value} value={state.value}>
                        {state.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {formErrors.state && (
                  <p className="text-red-500 text-sm">{formErrors.state}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="zip">Code postal</Label>
                <Input
                  id="zip"
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  className={formErrors.zip ? "border-red-500" : ""}
                />
                {formErrors.zip && (
                  <p className="text-red-500 text-sm">{formErrors.zip}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="genre">Genre</Label>
                <Select
                  name="genre"
                  value={formData.genre}
                  onValueChange={(value) => handleSelectChange("genre", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner le genre" />
                  </SelectTrigger>
                  <SelectContent>
                    {genreOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {formErrors.genre && (
                  <p className="text-red-500 text-sm">{formErrors.genre}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Numéro de téléphone</Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {formErrors.phone && (
                  <p className="text-red-500 text-sm">{formErrors.phone}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="dob">Date De Naissance</Label>
                <Input
                  id="dob"
                  name="dob"
                  type="date"
                  value={formData.dob}
                  onChange={handleChange}
                  className={formErrors.dob ? "border-red-500" : ""}
                />
                {formErrors.dob && (
                  <p className="text-red-500 text-sm">{formErrors.dob}</p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
          >
            Précédent
          </Button>
          {currentStep < steps.length - 1 ? (
            <Button onClick={nextStep}>Suivant</Button>
          ) : (
            <Button onClick={handleSubmit}>Soumettre</Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default CreateSubAdmin;
