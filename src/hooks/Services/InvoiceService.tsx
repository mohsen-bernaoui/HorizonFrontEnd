import axios from "axios";

const BASE_URL = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/invoice";
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});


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

};


export default InvoiceService;