import axios from "axios";
import { createApi } from "@/lib/api";

const axiosInstance = createApi("/payment");

const paymentService = {
  getPaymentsByStudentId: async (id) => {
    try {
      const response = await axiosInstance.get(`/getPaymentsByStudentId/${id}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        // Si la réponse est 404, renvoyez un tableau vide
        return [];
      }
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while fetching the payment"
      );
    }
  },
  exportReceiptAsPDF: async (paymentId) => {
    try {
      // Fetched rather than opened by address, so the request carries the token.
      const { data } = await axiosInstance.get(`/receiptPDF/${paymentId}`, { responseType: "blob" });
      return URL.createObjectURL(data);
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while exporting the receipt"
      );
    }
  },
  updateReceipt: async (paymentId, updates) => {
    try {
      const response = await axiosInstance.put(
        `/UpdateReceipt/${paymentId}`,
        updates
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while updating the receipt"
      );
    }
  },
  addPayment: async (paymentData) => {
    try {
      const response = await axiosInstance.post("/add", paymentData);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while adding the payment"
      );
    }
  },
  deletePayment: async (id) => {
    try {
      const response = await axiosInstance.delete(`/deletePayment/${id}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        // Si la réponse est 404, renvoyer un message spécifique
        throw new Error("Payment not found");
      }
      throw new Error(
        error.response?.data?.message ||
          "An error occurred while deleting the payment"
      );
    }
  },  
};



export default paymentService;