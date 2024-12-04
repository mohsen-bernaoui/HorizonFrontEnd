import axios from "axios";
import setupInterceptors from "../Interceptor/setupInterceptors";
const BASE_URL = "http://localhost:3000";
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});
const exceptionRoutes = [];
setupInterceptors(axiosInstance, exceptionRoutes);
const AdminDashBoadService = {
  /////teacher statistics
  averagesalary: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/average-salary/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching average salary:", error.message);
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching the average salary"
      );
    }
  },
  formationDistribution: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/formation-distribution/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching the formation distribution"
      );
    }
  },
  salaryPaymentMethods: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/salary-Payment-Methods/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  salaryPaymentsStatus: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/salary-Payments-Status/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getTeacherAgeDistribution: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Teacher-Age-Distribution/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getTeacherCountOverTime: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Teacher-Count-Over-Time/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getTeacherCourseCount: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/teacher-Course-Count/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getTeacherSalaryTrend: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Teacher-Salary-Trend/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  /////student statistics
  getGradeTrendData: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Grade-Trend-Data/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getAttendanceData: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Attendance-Data/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getDiplomaCountData: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Diploma-Count-Data/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getStudentCountData: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Student-Count-Data/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getStudentCourseEnrollement: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Student-Course-Enrollement/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getStudentAttendence: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Student-Attendence/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getStudentStatus: async (data) => {
    try {
      const startDate = data.startDate.toISOString();
      const endDate = data.endDate.toISOString();
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Student-Status/${startDate}/${endDate}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  /////general statistics
  getTotalEarnings: async () => {
    try {
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Total-Earnings`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getTotalSpending: async () => {
    try {
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Total-Spending`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getTotalStudents: async () => {
    try {
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Total-Students`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getTotalTeachers: async () => {
    try {
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Total-Teachers`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getTotalPaidSalaries: async () => {
    try {
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Total-Paid-Salaries`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
  getTotalPaidInvoices: async () => {
    try {
      const response = await axiosInstance.get(
        `/admin-dashboard/get-Total-Paid-Invoices`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching salary payment methods data"
      );
    }
  },
};

export default AdminDashBoadService;
