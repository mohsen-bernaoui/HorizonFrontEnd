import axios from 'axios';



const BASE_URL = 'http://localhost:3000'; // Replace with your backend URL



const diplomeService = {


    AddDiploma: async (diplomaData) => {
        try {
            // Envoie la requête POST pour ajouter les diplômes
            const response = await axios.post(`${BASE_URL}/diploma/addiploma`, diplomaData);
            
            // Retourne les données de la réponse
            return response.data;
        } catch (error) {
            console.error('Error adding diplomas:', error.response ? error.response.data : error.message);
            throw error;
        }
    },

    getDiploma : async (studientId) => {
        try {
            const response = await axios.get(`${BASE_URL}/diploma/diplomeByStudentId/${studientId}`);
            return response.data;
        } catch (error) {
            throw new Error('Error fetching diploma details');
        }
    },
    telechargerDiploma : async (diplomaId) => {
        try {
            const response = await axios.get(`${BASE_URL}/diploma/downloadAttestation/${diplomaId}`);
            return response.data;
        } catch (error) {
            throw new Error('Error download diploma details');
        }
    },

  
};

export default diplomeService;
