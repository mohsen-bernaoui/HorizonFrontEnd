import axios from "axios"; 
import { useQuery,useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/classes";
interface Filters {
  formation?: string;
  level?: string;
  query?: string;
}
export const useFetchClasses = (filters : Filters) => {
    return useQuery({
      queryKey: ["classes", filters], // La clé inclut les filtres pour invalidation
      queryFn: async () => {
        let queryString = "";
  
        // Construction de la chaîne de requête pour les filtres
        if (filters?.formation) {
          queryString += `&formation=${encodeURIComponent(filters.formation)}`;
        }
        if (filters?.level) {
          queryString += `&level=${encodeURIComponent(filters.level)}`;
        }
        if (filters?.query) {
          queryString += `&search=${encodeURIComponent(filters.query)}`;
        }
  
        try {
            const { data } = await axios.get(`${url}/AllClasses?${queryString}`);
            return data;
          } catch (error) {
            // Type-caster 'error' pour accéder à ses propriétés
            const err = error as { response?: { data?: { message?: string } } };
            toast.error(err.response?.data?.message || "Erreur lors de la récupération des classes.");
            throw error; // Relancer l'erreur si nécessaire
          }
      },
      enabled: !!filters, // Exécute la requête uniquement si des filtres existent
      staleTime: 5 * 60 * 1000, // Données considérées fraîches pendant 5 minutes
      cacheTime: 10 * 60 * 1000, // Mise en cache pendant 10 minutes
    });
  };

  export const useCreateClass = () => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (newClassData) => {
        const { data } = await axios.post(`${url}/creation`, newClassData);
        return data;
      },
      {
        onSuccess: () => {
          toast.success("Classe créée avec succès !");
          queryClient.invalidateQueries(["classes"]); // Mettre à jour les données des classes si nécessaire
          queryClient.invalidateQueries(["unassignedStudents"]); // Mettre à jour la liste des étudiants non assignés
        },
        onError: (error) => {
          console.error("Erreur lors de la création de la classe :", error);
          toast.error("Une erreur est survenue lors de la création de la classe.");
        },
      }
    );
  };

  export const useDeleteClass = () => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (classId) => {
        const { data } = await axios.delete(`${url}/delete/${classId}`);
        return data;
      },
      {
        onSuccess: () => {
          toast.success("Classe supprimée avec succès !");
          queryClient.invalidateQueries(["classes"]); // Rafraîchir la liste des classes
        },
        onError: (error) => {
          console.error("Erreur lors de la suppression de la classe :", error);
          toast.error("Une erreur est survenue lors de la suppression de la classe.");
        },
      }
    );
  };
  export const useGetClasseById = (id) => {
    return useQuery({
      queryKey: ["classe", id],
      queryFn: async () => {
        if (!id) throw new Error("classe ID is required");
        const { data } = await axios.get(`${url}/classe/${id}`);
        return data;
      },
      enabled: !!id,
    });
  };

  export const useEditClass = (id) => {
    const queryClient = useQueryClient();
  
    return useMutation(
      // Fonction asynchrone pour envoyer une requête PUT
      async (updatedClassData) => {
        const { data } = await axios.put(`${url}/updateclassdetails/${id}`, updatedClassData);
        return data;
      },
      {
        // Action à effectuer en cas de succès
        onSuccess: () => {
          toast.success("Classe mise à jour avec succès !");
          // Invalider le cache pour les requêtes associées aux classes
          queryClient.invalidateQueries(["classes"]);
          queryClient.refetchQueries(["class", id], { exact: true });
        },
        // Action à effectuer en cas d'erreur
        onError: (error) => {
          console.error("Erreur lors de la mise à jour de la classe :", error);
          toast.error("Erreur lors de la mise à jour de la classe.");
        },
      }
    );
  };

  export const useUpdateClassStudents = () => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async ({ classId, students }) => {
        const { data } = await axios.put(`${url}/updateClassStudents/${classId}`, { students });
        return data;
      },
      {
        onSuccess: (updatedClass) => {
          toast.success("Classe mise à jour avec succès !");
          queryClient.invalidateQueries(["class", updatedClass._id]); // Rafraîchir les données de la classe
          queryClient.invalidateQueries(["students"]); // Rafraîchir la liste des étudiants si nécessaire
        },
        onError: (error) => {
          console.error("Erreur lors de la mise à jour des étudiants de la classe :", error);
          toast.error("Une erreur est survenue lors de la mise à jour des étudiants.");
        },
      }
    );
  };