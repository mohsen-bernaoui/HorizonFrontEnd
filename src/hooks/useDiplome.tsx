import axios from "axios"; 
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/diploma";


//Add Diploma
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
      onSuccess: () => {
        toast.success("Diplômes ajoutés avec succès !");
        // console.log("Réponse du serveur :", data); // Debug
    },    
      onError: (error) => {
        // console.error("Erreur lors de l'ajout des diplômes :", error);
        toast.error("Erreur lors de l'ajout des diplômes !");
      },
    });
  };

  //Get Diploma By StudentID 
  export const useDiplomaDetailsByStudentId = (studentId) => {
    return useQuery(['diplomas', studentId], async () => {
        const response = await fetch(`${url}/diplomeByStudentId/${studentId}`);
        if (!response.ok) {
           // throw new Error('Erreur lors de la récupération des diplômes.');
        }
        return response.json();
    });
};


  //telechargement PDF Diploma
  export const useDownloadDiplomaPDF = () => {
    return useMutation({
        mutationFn: async (diplomaId) => {
            if (!diplomaId) throw new Error("Diploma ID is required");

            // Effectuer la requête pour récupérer le PDF
            const response = await axios.get(`${url}/downloadAttestation/${diplomaId}`, {
                responseType: 'arraybuffer', // Pour recevoir les données en tant que buffer
            });

            // Retourne l'objet complet pour utilisation ultérieure
            return {
                response, // Inclut l'objet complet pour déboguer les en-têtes
                pdfBuffer: response.data,
                filename: response.headers['content-disposition']
    ?.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/)?.[1] || 'diplome.pdf',
            };
        },
        onError: (error) => {
            toast.error("Erreur lors du téléchargement du diplôme.");
        },
        onSuccess: ({ response, pdfBuffer, filename }) => {
            // Utiliser le nom du fichier ou un nom par défaut
            const blob = new Blob([pdfBuffer], { type: 'application/pdf' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = filename || 'diplome.pdf';
            link.click();
            toast.success("Diplôme téléchargé avec succès !");
        },
    });
};


  //delete diplomas 
  export const useDeleteDiplomaById = () => {
    const queryClient = useQueryClient();

    return useMutation(
        async (diplomaId) => {
            const response = await fetch(`${url}/delete/${diplomaId}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error('Erreur lors de la suppression du diplôme.');
            }
            return response.json();
        },
        {
            onSuccess: () => {
                queryClient.invalidateQueries('diplomas');
                toast.success("Diplôme supprimé avec succès !");
            },
        }
    );
};

//get diplomas By ClassID
export const useGetDiplomasByClassId = (classId) => {
    return useQuery(
        ['diplomas', classId],
        async () => {
            const response = await fetch(`${url}/diplomas/${classId}`);
            if (!response.ok) {
                // throw new Error("Erreur lors de la récupération des diplômes.");
            }
            return response.json();
        },
        {
            enabled: !!classId, // N'exécute la requête que si classId est défini
            onSuccess: (data) => {
                // toast.success("Diplômes récupérés avec succès !");
            },
            onError: (error) => {
                // toast.error(error.message || "Une erreur s'est produite.");
            },
        }
    );
};