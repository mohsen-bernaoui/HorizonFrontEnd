import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "http://localhost:3000/salle";

// Fetch all Salles with optional filters
export const useFetchSalles = (filters: {
  nameSalle?: string;
  dateCreated?: string;
  sortBy?: string;
} = {}) => {
  return useQuery({
    queryKey: ["salles", filters],
    queryFn: async () => {
      let queryString = "";

      if (filters.nameSalle) {
        queryString += `&nameSalle=${encodeURIComponent(filters.nameSalle)}`;
      }
      if (filters.dateCreated) {
        queryString += `&dateCreated=${encodeURIComponent(filters.dateCreated)}`;
      }
      if (filters.sortBy) {
        queryString += `&sortBy=${filters.sortBy}`;
      }

      const { data } = await axios.get(`${url}/getAllSalle?${queryString}`);
      return data;
    },
    enabled: !!filters,
    onError: (error) => {
      toast.error("Erreur lors du chargement des salles.");
      console.error("Error fetching salles:", error);
    },
  });
};

// Add a new Salle
export const useAddSalle = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (newSalle: { name: string; capacity: number }) => {
      if (!newSalle.name || newSalle.capacity <= 0) {
        throw new Error("Le nom et une capacité valide sont requis.");
      }

      const { data } = await axios.post(`${url}/addSalle`, newSalle);
      return data;
    },
    {
      onSuccess: (data) => {
        toast.success(`Salle "${data.name}" ajoutée avec succès !`);
        queryClient.invalidateQueries(["salles"]);
      },
      onError: (error) => {
        toast.error("Erreur lors de l'ajout de la salle.");
        console.error("Error adding salle:", error);
      },
    }
  );
};

// Delete a Salle by ID
export const useDeleteSalle = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (salleId: string) => {
      const { data } = await axios.delete(`${url}/deletesalles/${salleId}`);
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

// Update a Salle
export const useUpdateSalle = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (updatedSalle: { id: string; name: string; capacity: number }) => {
      const { data } = await axios.put(`${url}/updateSalle/${updatedSalle.id}`, updatedSalle);
      return data;
    },
    {
      onSuccess: (data) => {
        toast.success(`Salle "${data.name}" mise à jour avec succès !`);
        queryClient.invalidateQueries(["salles"]);
      },
      onError: (error) => {
        toast.error("Erreur lors de la mise à jour de la salle.");
        console.error("Error updating salle:", error);
      },
    }
  );
};
