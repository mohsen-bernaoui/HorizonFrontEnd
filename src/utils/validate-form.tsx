export const validateField_Create_Sub_Admin = (name, value, password) => {
  if (value === undefined || value === null) {
    return `${name} est requis`; // Custom message for undefined or null values
  }

  switch (name) {
    case "username":
      return value.length < 3
        ? "Le nom d'utilisateur doit contenir au moins 3 caractères"
        : null;
    case "email":
      return !/\S+@\S+\.\S+/.test(value) ? "Adresse email invalide" : null;
    case "password":
      return value.length < 8
        ? "Le mot de passe doit contenir au moins 8 caractères"
        : null;
    case "confirmPassword":
      return value !== password
        ? "Les mots de passe ne correspondent pas"
        : null;
    case "firstName":
    case "lastName":
      return value.length < 2
        ? `${
            name === "firstName" ? "Le prénom" : "Le nom"
          } doit contenir au moins 2 caractères`
        : null;
    case "address.city":
      return value.length === 0 ? "La ville est obligatoire" : null;
    case "address.state":
      return value.length === 0 ? "L'état est obligatoire" : null;
    case "address.zip":
      return !/^\d{4}$/.test(value)
        ? "Le code postal doit contenir exactement 4 chiffres"
        : null;
    case "genre":
      return value.length === 0 ? "Veuillez sélectionner un genre" : null;
    case "dob":
      if (value.length === 0) {
        return "La date de naissance est obligatoire";
      }
      const dob = new Date(value);
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const month = today.getMonth() - dob.getMonth();
      if (month < 0 || (month === 0 && today.getDate() < dob.getDate())) {
        age--;
      }
      return age < 18 ? "L'âge doit être supérieur ou égal à 18 ans" : null;
    case "phone":
      return !/^\d{8}$/.test(value)
        ? "Le numéro de téléphone doit contenir exactement 8 chiffres"
        : null;
    default:
      return null;
  }
};

export const validateField_User_Edit = (
  name: string,
  value: string,
  password?: string
) => {
  switch (name) {
    case "username":
      return value.length < 3
        ? "Le nom d'utilisateur doit contenir au moins 3 caractères"
        : null;
    case "email":
      return !/\S+@\S+\.\S+/.test(value) ? "Adresse email invalide" : null;
    case "firstName":
    case "lastName":
      return value.length < 2
        ? `${
            name === "firstName" ? "Le prénom" : "Le nom"
          } doit contenir au moins 2 caractères`
        : null;
    case "phone":
      return !/^\d{8}$/.test(value)
        ? "Le numéro de téléphone doit contenir exactement 8 chiffres"
        : null;
    case "address.city":
      return value.length === 0 ? "La ville est obligatoire" : null;
    case "address.state":
      return value.length === 0
        ? `${name === "city" ? "La ville" : "L'état"} est obligatoire`
        : null;
    case "address.zip":
      return !/^\d{4}$/.test(value)
        ? "Le code postal doit contenir exactement 4 chiffres"
        : null;
    case "genre":
      return value.length === 0 ? "Veuillez sélectionner un genre" : null;
    case "dob":
      if (value.length === 0) {
        return "La date de naissance est obligatoire";
      }
      const dob = new Date(value);
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const month = today.getMonth() - dob.getMonth();
      if (month < 0 || (month === 0 && today.getDate() < dob.getDate())) {
        age--;
      }
      return age < 18 ? "L'âge doit être supérieur ou égal à 18 ans" : null;
    default:
      return null;
  }
};
