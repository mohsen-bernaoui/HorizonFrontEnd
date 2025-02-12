import axios from "axios"; 
import toast from "react-hot-toast";
import { useQuery, useMutation, useQueryClient } from "react-query";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/invoice";

export const useGetAllInvoices = (p0: { query: any; }) => {
    return useQuery({
      queryKey: ["factures"],
      queryFn: async () => {
        const { data } = await axios.get(`${url}/getAllInvoices`);
        return data;
      },
      onError: (error) => {
        console.error("Error fetching invoice:", error);
      },
    });
  };
  
  export const useGetInvoiceByStudentId = (Studentid) => {
    return useQuery({
      queryKey: ["factures", Studentid],
      queryFn: async () => {
        if (!Studentid) throw new Error("Invoice ID is required");
        const { data } = await axios.get(`${url}/getInvoiceById/${Studentid}`);
        return data;
      },
      enabled: !!Studentid,
    });
  };

  export const useGetInvoiceWithStudentInfo = (InvoiceId) => {
    return useQuery({
      queryKey: ["factures", InvoiceId],
      queryFn: async () => {
        if (!InvoiceId) throw new Error("Invoice ID is required");
        const { data } = await axios.get(`${url}/getInvoiceWithStudentInfo/${InvoiceId}`);
        return data;
      },
      enabled: !!InvoiceId,
    });
  };

  export const useGetInvoicesByCurrentMonthAndYear = () => {
    return useQuery({
      queryKey: ["factures"],
      queryFn: async () => {
        const { data } = await axios.get(`${url}/getInvoicesByCurrentMonthAndYear`);
        return data;
      },
      onError: (error) => {
        console.error("Error fetching invoice:", error);
      },
    });
  };

  export const useEditInvoice = (studentId,invoiceId) => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (updatedInvoiceData) => {
        const { data } = await axios.put(`${url}/updateInvoice/${studentId}/${invoiceId}`, updatedInvoiceData);
        return data;
      },
      {
        onSuccess: () => {
          toast.success("Facture mis à jour avec succès !");
          queryClient.invalidateQueries(["invoices"]);
          queryClient.refetchQueries(["invoice", studentId,invoiceId], { exact: true });
        },
        onError: (error) => {
          console.error("Error updating invoice:", error);
          toast.error("Erreur lors de la mise à jour de la facture.");
        },
      }
    );
  };

  export const useEditInvoiceStatus = (Id,status) => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (updatedInvoiceData) => {
        const { data } = await axios.put(`${url}/updateInvoiceStatus/${Id}/${status}`, updatedInvoiceData);
        return data;
      },
      {
        onSuccess: () => {
          toast.success("Statut mis à jour avec succès !");
          queryClient.invalidateQueries(["status"]);
          queryClient.refetchQueries(["status", Id,status], { exact: true });
        },
        onError: (error) => {
          console.error("Error updating status:", error);
          toast.error("Erreur lors de la mise à jour du statut.");
        },
      }
    );
  };


  export const useDeleteInvoice = () => {
    const queryClient = useQueryClient();
  
    return useMutation(
      async (id) => {
        const { data } = await axios.delete(`${url}/deleteInvoiceById/${id}`);
        return data;
      },
      {
        onSuccess: () => {
          toast.success("Facture supprimée avec succès !");
          queryClient.invalidateQueries(["invoices"]);
        },
        onError: (error) => {
          console.error("Error deleting invoice:", error);
          toast.error("Erreur lors de la suppression de la facture.");
        },
      }
    );
  };