import axios from "axios"; 
import { useQuery, useMutation, useQueryClient } from "react-query";

const url = "http://localhost:3000/formation";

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
export const useCoursesByClassId = (classId) => {
  return useQuery({
    queryKey: ["Courses", classId],
    queryFn: async () => {
      if (!classId) {
        throw new Error("Class ID est requis");
      }
      const { data } = await axios.get(`${url}/getcourses/${classId}/courses`);
      return data;
    },
    enabled: !!classId, // Empêche l'exécution de la requête si classId est null ou undefined
    onError: (error) => {
      console.error("Erreur lors de la récupération des cours:", error);
    },
  });
};