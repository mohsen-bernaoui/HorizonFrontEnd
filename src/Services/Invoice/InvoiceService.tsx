import axios from "axios";
import setupInterceptors from "./Interceptor/setupInterceptors";

const BASE_URL = "http://localhost:3000/invoice";
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// Define exception routes if there are any
const exceptionRoutes = [];
setupInterceptors(axiosInstance, exceptionRoutes);

const InvoiceService = {
  updateInvoice: async (studentId, invoiceId, updates) => {
    try {
      const response = await axiosInstance.put(
        `/updateInvoice/${studentId}/${invoiceId}`,
        updates
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while updating the invoice"
      );
    }
  },
  updateInvoiceStatus: async (id, status) => {
    try {
      const response = await axiosInstance.put(`/updateInvoiceStatus/${id}/${status}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while updating the invoice status"
      );
    }
  },

  getInvoiceByStudentId: async (id) => {
    try {
      const response = await axiosInstance.get(`/getInvoiceById/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching the invoice"
      );
    }
  },
  getInvoiceWithStudentInfo: async (id) => {
    try {
      const response = await axiosInstance.get(`/getInvoiceWithStudentInfo/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching the invoice"
      );
    }
  },

  get_All_Invoices: async () => {
    try {
      const response = await axiosInstance.get(`/getAllInvoices`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching the invoice"
      );
    }
  },
  getInvoicesByCurrentMonthAndYear: async () => {
    try {
      const response = await axiosInstance.get(`/getInvoicesByCurrentMonthAndYear`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching the invoices by month"
      );
    }
  },

deleteInvoiceById: async (id) => {
  try {
    const response = await axiosInstance.delete(`/deleteInvoiceById/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        "An error occurred while fetching the invoice"
    );
  }
},


};


export default InvoiceService;
