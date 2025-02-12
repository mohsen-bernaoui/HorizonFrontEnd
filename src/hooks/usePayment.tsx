import axios from "axios"; 
import toast from "react-hot-toast";
import { useQuery, useMutation, useQueryClient } from "react-query";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/payment";

export const useGetPaymentByStudentId = (Studentid) => {
    return useQuery({
      queryKey: ["paiements", Studentid],
      queryFn: async () => {
        if (!Studentid) throw new Error("Student ID is required");
        const { data } = await axios.get(`${url}/getPaymentsByStudentId/${Studentid}`);
        return data;
      },
      enabled: !!Studentid,
    });
};

export const useExportReceiptAsPDF = (paymentId) => {
    return useQuery({
      queryKey: ["paiements", paymentId],
      queryFn: async () => {
        if (!paymentId) throw new Error("Payment ID is required");
        const { data } = await axios.get(`${url}/receiptPDF/${paymentId}`);
        return data;
      },
      enabled: !!paymentId,
    });
};

export const useEditPayment = (paymentId) => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (updatedPaymentData) => {
        const { data } = await axios.put(`${url}/UpdateReceipt/${paymentId}`, updatedPaymentData);
        return data;
      },
      {
        onSuccess: () => {
          toast.success("Facture mis à jour avec succès !");
          queryClient.invalidateQueries(["invoices"]);
          queryClient.refetchQueries(["invoice", paymentId], { exact: true });
        },
        onError: (error) => {
          console.error("Error updating invoice:", error);
          toast.error("Erreur lors de la mise à jour de la facture.");
        },
      }
    );
  };


  export const useAddPayment = () => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (newPayment) => {
        const { data } = await axios.post(`${url}/add`, newPayment);
        return data;
      },
      {
        onSuccess: () => {
        toast.success("Paiement ajouté avec succès !");
        queryClient.invalidateQueries(["payments"]);
        },
        onError: (error) => {
          console.error("Error adding payment:", error);
        },
      }
    );
  };

  export const useDeletePayment = () => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (id) => {
        const { data } = await axios.delete(`${url}/deletePayment/${id}`);
        return data;
      },
      {
        onSuccess: () => {
          toast.success("Paiement supprimée avec succès !");
          queryClient.invalidateQueries(["payments"]);
        },
        onError: (error) => {
          console.error("Error deleting payment:", error);
          toast.error("Erreur lors de la suppression du paiement.");
        },
      }
    );
  };


  export const useEditReceipt = (id) => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (updatedReceiptData) => {
        const { data } = await axios.put(`${url}/UpdateReceipt/${id}`, updatedReceiptData);
        return data;
      },
      {
        onSuccess: () => {
          toast.success("Reçu mis à jour avec succès !");
          queryClient.invalidateQueries(["Receipts"]);
          queryClient.refetchQueries(["Receipt", id], { exact: true });
        },
        onError: (error) => {
          console.error("Error updating Receipt:", error);
          toast.error("Erreur lors de la mise à jour du reçu.");
        },
      }
    );
  };