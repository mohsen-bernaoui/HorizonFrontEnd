import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/teacher";

export const useFetchTeachers = (filters) => {
  return useQuery({
    queryKey: ["teachers", filters],
    queryFn: async () => {
      let queryString = '';
      if (filters.query) {
        queryString += `&search=${encodeURIComponent(filters.query)}`;
      }
      if (filters.state) {
        queryString += `&state=${encodeURIComponent(filters.state)}`;
      }
        if (filters.formation) {
        queryString += `&formation=${filters.formation}`;
      }
      if (filters.course) {
        queryString += `&course=${filters.course}`;
      }
      if (filters.sortBy) {
        queryString += `&sortBy=${filters.sortBy}`;
      }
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

export const useDeleteTeacher = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (id) => {
      const { data } = await axios.delete(`${url}/delete/${id}`);
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Enseignant supprimé avec succès !");
        queryClient.invalidateQueries(["teachers"]);
      },
      onError: (error) => {
        console.error("Error deleting student:", error);
        toast.error("Erreur lors de la suppression de l'Enseignant.");
      },
    }
  );
};


export const useGetTeacherSchedule = (teacherId) => {
  return useQuery({
    queryFn: async () => {
      if (!teacherId) throw new Error("Teacher ID is required");
      const { data } = await axios.get(`${url}/getTeacherSchedule/${teacherId}`);
      return data;
    },
    enabled: !!teacherId,
  });
};
