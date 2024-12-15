import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "http://localhost:3000/teacher";

export const useFetchTeachers = (filters: {
  query?: string;
  sortBy?: string;
  // Add other filter properties as needed
}) => {
  return useQuery({
    queryKey: ["teachers", filters],
    queryFn: async () => {
      let queryString = '';
      if (filters.query) {
        queryString += `&search=${encodeURIComponent(filters.query)}`;
      }
      if (filters.sortBy) {
        queryString += `&sortBy=${filters.sortBy}`;
      }
      // Add other filters here as needed
      const { data } = await axios.get(`${url}/getAll?${queryString}`);
      return data;
    },
    enabled: !!filters,
  });
};

export const useAddTeacher = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (newTeacher) => {
      const { data } = await axios.post(`${url}/add`, newTeacher);
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Enseignant ajouté avec succès ! Redirection vers la table des enseignants en cours...");
        queryClient.invalidateQueries(["teachers"]);
      },
      onError: (error) => {
        console.error("Error adding teacher:", error);
        toast.error("Une erreur est survenue lors de l'ajout de l'enseignant");
      },
    }
  );
};