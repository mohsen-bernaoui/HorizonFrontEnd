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

export const useGetTeacherById = (id) => {
  return useQuery({
    queryKey: ["Teacher", id],
    queryFn: async () => {
      if (!id) throw new Error("Teacher ID is required");
      const { data } = await axios.get(`${url}/getById/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

export const useEditTeacher = (id) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (updatedTeacherData) => {
      const { data } = await axios.put(`${url}/update/${id}`, updatedTeacherData);
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Enseignant mis à jour avec succès !");
        queryClient.invalidateQueries(["Teachers"]);
        queryClient.refetchQueries(["Teacher", id], { exact: true });
      },
      onError: (error) => {
        console.error("Error updating Teacher:", error);
        toast.error("Erreur lors de la mise à jour de l'enseignant.");
      },
    }
  );
};