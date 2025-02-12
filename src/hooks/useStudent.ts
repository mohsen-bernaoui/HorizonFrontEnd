import axios from "axios"; 
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/student";

export const useFetchStudents = (filters) => {
    return useQuery({
      queryKey: ["students", filters],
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
          if (filters.classId) {
          queryString += `&classId=${filters.classId}`;
        }
          if (filters.sortBy) {
          queryString += `&sortBy=${filters.sortBy}`;
        }
          const { data } = await axios.get(`${url}/all?${queryString}`);
        return data;
      },
      enabled: !!filters,
    });
  };

  export const useAddStudent = () => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (newStudent) => {
        const { data } = await axios.post(`${url}/add`, newStudent);
        return data;
      },
      {
        onSuccess: () => {
        toast.success("Étudiant ajouté avec succès ! Redirection vers la table des étudiants en cours...");
        queryClient.invalidateQueries(["students"]);
        },
        onError: (error) => {
          console.error("Error adding student:", error);
        },
      }
    );
  };

  export const useGetStudentById = (id) => {
    return useQuery({
      queryKey: ["student", id],
      queryFn: async () => {
        if (!id) throw new Error("Student ID is required");
        const { data } = await axios.get(`${url}/getById/${id}`);
        return data;
      },
      enabled: !!id,
    });
  };

  export const useEditStudent = (id) => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (updatedStudentData) => {
        const { data } = await axios.put(`${url}/editStudent/${id}`, updatedStudentData);
        return data;
      },
      {
        onSuccess: () => {
          toast.success("Étudiant mis à jour avec succès !");
          queryClient.invalidateQueries(["students"]);
          queryClient.refetchQueries(["student", id], { exact: true });
        },
        onError: (error) => {
          console.error("Error updating student:", error);
          toast.error("Erreur lors de la mise à jour de l'étudiant.");
        },
      }
    );
  };

  export const useDeleteStudent = () => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (id) => {
        const { data } = await axios.delete(`${url}/deleteStudent/${id}`);
        return data;
      },
      {
        onSuccess: () => {
          toast.success("Étudiant supprimé avec succès !");
          queryClient.invalidateQueries(["students"]);
        },
        onError: (error) => {
          console.error("Error deleting student:", error);
          toast.error("Erreur lors de la suppression de l'étudiant.");
        },
      }
    );
  };
  export const useUnassignedStudents = () => {
    return useQuery(
      "unassignedStudents",
      async () => {
        const { data } = await axios.get(`${url}/getUnassignedStudent`);
        return data;
      },
      {
        onError: (error) => {
          console.error("Erreur lors de la récupération des étudiants non assignés :", error);
        },
      }
    );
  };

  export const useStudentsForClassEdit = (classId: string) => {
    return useQuery(
      ["studentsForClassEdit", classId],
      async () => {
        const { data } = await axios.get(`${url}/getunsAndassstudent/${classId}`); // Ajout du "/" avant ${classId}
        return data;
      },
      {
        enabled: !!classId, // Ne lance la requête que si classId est défini
        onError: (error) => {
          console.error("Erreur lors de la récupération des étudiants :", error);
        },
      }
    );
  };
  export const useGetFormationByStudentId = (StudentId) => {
    return useQuery({
      queryKey: ["student", StudentId],
      queryFn: async () => {
        if (!StudentId) throw new Error("Student ID is required");
        const { data } = await axios.get(`${url}/getFormationByStudentId/${StudentId}`);
        return data;
      },
      enabled: !!StudentId,
    });
  };