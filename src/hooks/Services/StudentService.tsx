import axios from "axios";

const BASE_URL = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/student";
const axiosInstance = axios.create({
  baseURL: BASE_URL,
});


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