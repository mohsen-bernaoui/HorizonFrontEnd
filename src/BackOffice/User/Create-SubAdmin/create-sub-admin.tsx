import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import ProgressBar from "./progress-bar"
import  RoleCheckbox  from "./role-checkbox"
import { validateField_Create_Sub_Admin } from "@/utils/validate-form"
import { statesOfTunisia } from "@/data/states-of-tunisia"

 function CreateSubAdmin() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0)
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
  })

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
    dob: null,
  })

  const [isStudentChecked, setIsStudentChecked] = useState(false)
  const [studentActions, setStudentActions] = useState({
    add: false,
    edit: false,
    delete: false,
  })

  const [isTeacherChecked, setIsTeacherChecked] = useState(false)
  const [teacherActions, setTeacherActions] = useState({
    add: false,
    edit: false,
    delete: false,
  })

  const steps = [
    "Étape 1: Acount personnelles",
    "Étape 2: Informations personnelles",
    "Étape 3: Privilèges",
  ]

  const genreOptions = [
    { value: "Mâle", label: "Mâle" },
    { value: "Femelle", label: "Femelle" },
    { value: "Autre", label: "Autre" },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })

    const error = validateField_Create_Sub_Admin(name, value, formData.password)
    setFormErrors({
      ...formErrors,
      [name]: error,
    })
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value })

    const error = validateField_Create_Sub_Admin(name, value)
    setFormErrors({
      ...formErrors,
      [name]: error,
    })
  }

  const nextStep = () => setCurrentStep(currentStep + 1)
  const prevStep = () => setCurrentStep(currentStep - 1)

  const handleSubmit = async () => {
    // Implement form submission logic here
    console.log("Form submitted:", formData)
    // Navigate to users page after successful submission
    navigate("/admin/Utilisateurs")
  }

  return (
    <Card className="w-full max-w-4xl mx-auto mt-20">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Ajouter un SubAdmin</CardTitle>
      </CardHeader>
      <CardContent>
        <Button
          variant="outline"
          className="mb-6"
          onClick={() => navigate("/admin/Utilisateurs")}
        >
          Retour
        </Button>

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
                  error={formErrors.username}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={formErrors.email}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  error={formErrors.password}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmer Mot de passe</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  error={formErrors.confirmPassword}
                />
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
                  error={formErrors.firstName}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nom</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  error={formErrors.lastName}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">Ville</Label>
                <Input
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  error={formErrors.city}
                />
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
              </div>
              <div className="space-y-2">
                <Label htmlFor="zip">Code postal</Label>
                <Input
                  id="zip"
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  error={formErrors.zip}
                />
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
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Numéro de téléphone</Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dob">Date De Naissance</Label>
                <Input
                  id="dob"
                  name="dob"
                  type="date"
                  value={formData.dob}
                  onChange={handleChange}
                  error={formErrors.dob}
                />
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Permissions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <RoleCheckbox
                role="Étudiante"
                isChecked={isStudentChecked}
                setIsChecked={setIsStudentChecked}
                actions={studentActions}
                setActions={setStudentActions}
              />
              <RoleCheckbox
                role="Professeur"
                isChecked={isTeacherChecked}
                setIsChecked={setIsTeacherChecked}
                actions={teacherActions}
                setActions={setTeacherActions}
              />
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
  )
}

export default CreateSubAdmin;