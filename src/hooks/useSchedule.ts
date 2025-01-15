import axios from "axios";
import { useQuery } from "react-query";
import toast from "react-hot-toast";

const url = "http://localhost:3000/schedule";

const emptySchedule = [
    { day: "lundi", times: [] },
    { day: "mardi", times: [] },
    { day: "mercredi", times: [] },
    { day: "jeudi", times: [] },
    { day: "vendredi", times: [] },
    { day: "samedi", times: [] },
  ];
  

export const useFetchSchedule = (classId) => {
    return useQuery({
      queryKey: ["schedule", classId], // Clé unique pour chaque classe
      queryFn: async () => {
        if (!classId) {
          throw new Error("L'ID de la classe est requis pour récupérer l'emploi du temps.");
        }
  
        try {
          const { data } = await axios.get(`${url}/getschedulebyclassid/${classId}`);
          return data; // Retourne les données de l'emploi du temps récupéré
        } catch (error) {
          if (error.response?.status === 404) {
            // Renvoie un emploi du temps vide si aucune donnée n'est trouvée
            return { days: emptySchedule }; 
          }
  
          const err = error.response?.data?.message || "Erreur lors de la récupération de l'emploi du temps.";
          toast.error(err);
          throw error; // Lève l'erreur si autre type d'erreur
        }
      },
      enabled: !!classId, // Fetch activé seulement si classId est défini
      staleTime: 5 * 60 * 1000, // Données fraîches pendant 5 minutes
      cacheTime: 10 * 60 * 1000, // Cache pendant 10 minutes
    });
  };
  export const useAvailableRooms = (day, start, end) => {
    return useQuery({
      queryKey: ["availableRooms", day, start, end], // Clé unique pour chaque requête
      queryFn: async () => {
        if (!day || !start || !end) {
          throw new Error("Les paramètres 'day', 'start' et 'end' sont requis");
        }
        const { data } = await axios.post(`${url}/getAvailableRooms`, { day, start, end });
        return data;
      },
      enabled: !!day && !!start && !!end, // Empêche la requête si les paramètres sont absents
      onError: (error) => {
        console.error("Erreur lors de la récupération des salles disponibles:", error);
      },
    });
  };