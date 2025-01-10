import axios from "axios"; 
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "http://localhost:3000/diploma";

export const useAddDiploma = () => {
    return useMutation({
      mutationFn: async ({ studentIds, classId, dateIssued }) => {
        // Validation locale avant d'envoyer la requête
        if (!studentIds || !classId || !dateIssued || studentIds.length === 0) {
          throw new Error("Tous les champs sont obligatoires, y compris les étudiants.");
        }
  
        // Envoi de la requête au backend
        const { data } = await axios.post(`${url}/addiploma`, {
          studentIds,
          classId,
          dateIssued,
        });
  
        return data;
      },
      onSuccess: (data) => {
        toast.success("Diplômes ajoutés avec succès !");
        console.log("Diplômes créés :", data.diplomas);
      },
      onError: (error) => {
        console.error("Erreur lors de l'ajout des diplômes :", error);
        toast.error("Erreur lors de l'ajout des diplômes !");
      },
    });
  };