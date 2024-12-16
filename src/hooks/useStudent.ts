import axios from "axios"; 
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "http://localhost:3000/student";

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