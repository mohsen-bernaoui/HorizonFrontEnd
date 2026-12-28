import axios from "axios";
import { API_URL, createApi } from "@/lib/api";

const BASE_URL = `${API_URL}/student`;
const axiosInstance = createApi("/student");


const studentServices = {
    getFormationByStudentId: async (id) => {
        try {
          const response = await axiosInstance.get(
            `/getFormationByStudentId/${id}`
          );
          return response.data;
        } catch (error) {
          throw new Error(
            error.response?.data?.message ||
              "An error occurred while fetching the formation"
          );
        }
      },
}

export default studentServices;