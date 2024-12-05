import axios from "axios"; 
import { useQuery } from "react-query";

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

