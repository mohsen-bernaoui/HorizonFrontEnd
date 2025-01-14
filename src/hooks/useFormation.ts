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
