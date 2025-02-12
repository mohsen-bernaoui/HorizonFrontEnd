import axios from "axios";
import setupInterceptors from "./Interceptor/setupInterceptors";
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";
const baseUrl = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/salle";
// Fetch all Salles with optional filters
export const useFetchSalles = (filters) => {
  return useQuery({
    queryKey: ["salles", filters],
    queryFn: async () => {
      let queryString = "";
      if (filters?.nameSalle) {
        queryString += `&nameSalle=${encodeURIComponent(filters.nameSalle)}`;
      }
      if (filters?.dateCreated) {
        queryString += `&dateCreated=${encodeURIComponent(filters.dateCreated)}`;
      }
      const { data } = await axios.get(`${baseUrl}/getAllSalle?${queryString}`);
      return data;
    },
    enabled: !!filters,
  });
};
// Add a new Salle
export const useAddSalle = () => {
  const queryClient = useQueryClient();
  return useMutation(
    async (newSalle) => {
      const { data } = await axios.post(`${baseUrl}/addSalle`, newSalle);
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Salle ajoutée avec succès !");
        queryClient.invalidateQueries(["salles"]);
      },
      onError: (error) => {
        toast.error("Erreur lors de l'ajout de la salle.");
        console.error("Error adding salle:", error);
      },
    }
  );
};
// Fetch a single salle by ID
export const fetchSalleById = async (id: string) => {
  const response = await axios.get(`${baseUrl}/${id}`);
  return response.data;
};
// Update an existing salle
export const useUpdateSalle = () => {
  const queryClient = useQueryClient();
  return useMutation(
    async ({ id, nameSalle }: { id: string; nameSalle: string }) => {
      const response = await axios.put(`${baseUrl}/updateSalle/${id}`, { nameSalle });
      return response.data;
    },
    {
      onSuccess: () => {
        toast.success("Salle modifiée avec succès !");
        // Invalidate the query to refresh the list
        queryClient.invalidateQueries(["salles"]);
      },
      onError: () => {
        toast.error("Erreur lors de la modification de la salle.");
      },
    }
  );
};
// Delete a Salle by ID
export const useDeleteSalle = () => {
  const queryClient = useQueryClient();
  return useMutation(
    async (salleId: string) => {
      const { data } = await axios.delete(`${baseUrl}/deletesalles/${salleId}`);
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Salle supprimée avec succès !");
        queryClient.invalidateQueries(["salles"]);
      },
      onError: (error) => {
        toast.error("Erreur lors de la suppression de la salle.");
        console.error("Error deleting salle:", error);
      },
    }
  );
};