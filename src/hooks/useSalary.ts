import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/teacher/salaries";

// Fetch All Salaries
export const useFetchSalaries = (filters = {}) => {
  return useQuery({
    queryKey: ["salaries", filters],
    queryFn: async () => {
      let queryString = '';
      if (filters.teacherId) {
        queryString += `teacherId=${encodeURIComponent(filters.teacherId)}`;
      }
      if (filters.month) {
        queryString += `&month=${encodeURIComponent(filters.month)}`;
      }
      const { data } = await axios.get(`${url}/getAll?${queryString}`);
      return data;
    },
    enabled: !!filters,
  });
};

// Fetch Salaries by Teacher ID
export const useFetchSalariesByTeacher = (teacherId) => {
  return useQuery({
    queryKey: ["salaries", "teacher", teacherId],
    queryFn: async () => {
      if (!teacherId) throw new Error("Teacher ID is required");
      const { data } = await axios.get(`${url}/teacher/${teacherId}`);
      return data;
    },
    enabled: !!teacherId,
  });
};

export const useFetchSalaryById = (id) => {
  return useQuery({
    queryKey: ["salary", id],
    queryFn: async () => {
      if (!id) throw new Error("Salary ID is required");
      const { data } = await axios.get(`${url}/getById/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

// Add a New Salary
export const useAddSalary = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (newSalary) => {
      const { data } = await axios.post(`${url}/create`, newSalary);
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Salaire ajouté avec succès !");
        queryClient.invalidateQueries(["salaries"]);
      },
      onError: (error) => {
        console.error("Error adding salary:", error);
        toast.error("Une erreur est survenue lors de l'ajout du salaire.");
      },
    }
  );
};

// Update an Existing Salary
export const useEditSalary = (id) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (updatedSalary) => {
      const { data } = await axios.put(`${url}/update/${id}`, updatedSalary);
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Salaire mis à jour avec succès !");
        queryClient.invalidateQueries(["salaries"]);
        queryClient.refetchQueries(["salary", id], { exact: true });
      },
      onError: (error) => {
        console.error("Error updating salary:", error);
        toast.error("Erreur lors de la mise à jour du salaire.");
      },
    }
  );
};

// Delete a Salary
export const useDeleteSalary = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (id) => {
      const { data } = await axios.delete(`${url}/delete/${id}`);
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Salaire supprimé avec succès !");
        queryClient.invalidateQueries(["salaries"]);
      },
      onError: (error) => {
        console.error("Error deleting salary:", error);
        toast.error("Une erreur est survenue lors de la suppression du salaire.");
      },
    }
  );
};
