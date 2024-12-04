import axios from "axios";
import setupInterceptors from "./Interceptor/setupInterceptors";
const BASE_URL = "http://localhost:3000";
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});
const exceptionRoutes = [];
setupInterceptors(axiosInstance, exceptionRoutes);
const LoggerService = {
  getUserApiLogs: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
        const userId = data.userId;
      const response = await axiosInstance.get(
        `/logger/getUserApiLogs/${startDate}/${endDate}/${userId}`
      );
      return response.data.logs;
    } catch (error) {
      console.error("Error fetching user logs:", error);
      throw error;
    }
  },
  getUserWorkHours: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const userId = data.userId;
      const response = await axiosInstance.get(
        `/logger/getUserWorkHours/${startDate}/${endDate}/${userId}`
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching user work hours:", error);
      throw error;
    }
  },
};
export default LoggerService;
