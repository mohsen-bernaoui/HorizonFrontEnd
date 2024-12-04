import axios from 'axios';

const BASE_URL = 'http://localhost:3000'; // Replace with your backend URL

const absenceService = {

        getAbsences : async (studientId) => {
            try {
                const response = await axios.get(`${BASE_URL}/absence/afficheAbsence/${studientId}`);
                return response.data;
            } catch (error) {
                throw new Error('Error fetching absences details');
            }
        },
        AddAbsence: async (classId, absenceData) => {
            try {
                // Envoyez directement absenceData
                const response = await axios.post(`${BASE_URL}/absence/ajouterAbsence/${classId}`, absenceData);
                return response.data;
            } catch (error) {
                console.error('Error saving absences:', error.response ? error.response.data : error.message);
                throw error;
            }
        },
        
        getStudentsByClassId: async (classId) => {
            try {
              const response = await axios.get(`${BASE_URL}/absence/etudiantsbyclassId/${classId}`);
              return response.data;
            } catch (error) {
              console.error('Error fetching students by class ID:', error);
              throw error;
            }
          },
          getCoursByClassId: async (classId) => {
            try {
              const response = await axios.get(`${BASE_URL}/absence/coursByClassId/${classId}`);
              return response.data;
            } catch (error) {
              console.error('Error fetching cours by class ID:', error);
              throw error;
            }
          },
         
          updateAbsenceReason: async (absenceId, newReason) => {
            try {
              const response = await axios.put(`${BASE_URL}/absence/updateRaison/${absenceId}`, {
                reason: newReason
              });
              return response.data; // Retourner les données de la réponse
            } catch (error) {
              console.error('Error updating absence reason:', error);
              throw error; // Propager l'erreur pour la gérer au niveau du composant appelant
            }
          },


}


export default absenceService;