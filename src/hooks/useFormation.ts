import axios from "axios"; 
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/formation";


//get all formations
export const useFormations = () => {
  return useQuery({
    queryKey: ["formations"],
    queryFn: async () => {
      const { data } = await axios.get(`${url}/getAllFormations`);
      return data;
    },
    onError: (error) => {
      console.error("Error fetching formations:", error);
    },
  });
};
//add new formation
export const useAddFormation = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (newFormation) => {
      const { data } = await axios.post(`${url}/addFormationwithId`, newFormation);
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Formation ajoutée avec succès !");
        queryClient.invalidateQueries(["formations"]); 
      },
      onError: (error) => {
        console.error("Erreur lors de l'ajout de la formation :", error.response?.data);
        toast.error("Échec de l'ajout de la formation. Veuillez réessayer.");
      },
      
      
    }
  );
};

// Définir le type des paramètres pour la mise à jour
type UpdateFormationParams = {
  id: string; 
  updates: Record<string, any>; 
};
//update formationby id
export const useUpdateFormation = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async ({ id, updates }: UpdateFormationParams) => {
      const { data } = await axios.put(`${url}/updateFormation/${id}`, updates);
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Formation mise à jour avec succès !");
        queryClient.invalidateQueries(["formations"]); 
      },
      onError: (error) => {
        console.error("Erreur lors de la mise à jour de la formation :", error);
        toast.error("Échec de la mise à jour de la formation. Veuillez réessayer.");
      },
    }
  );
};
// Get a formation by id
export const useFormationById = (id: string) => {
  return useQuery({
    queryKey: ["formation", id],
    queryFn: async () => {
      const { data } = await axios.get(`${url}/getFormation/${id}`);
      return data;
    },
    onError: (error) => {
      console.error(`Erreur lors de la récupération de la formation avec l'ID ${id} :`, error);
    },
    enabled: !!id, 
  });
};


// Définir le type des paramètres pour la suppression
type DeleteFormationsParams = {
  ids: string[]; 
};
//supprimer une ou plusieurs formations
export const useDeleteFormation = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async ({ ids }: DeleteFormationsParams) => {
      const { data } = await axios.post(`${url}/deleteFormation`, { ids });
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Formation(s) supprimée(s) avec succès !");
        queryClient.invalidateQueries(["formations"]); 
      },
      onError: (error) => {
        console.error("Erreur lors de la suppression des formations :", error);
        toast.error("Échec de la suppression des formations. Veuillez réessayer.");
      },
    }
  );
};

