import axios from 'axios';

const BASE_URL = 'http://localhost:3000'; // Replace with your backend URL

const gradeService = {

        getClassAndFormation : async (classId) => {
            try {
                const response = await axios.get(`${BASE_URL}/grade/EtudiantsCourses/${classId}`);
                return response.data;
            } catch (error) {
                throw new Error('Error fetching class details');
            }
        },
        saveGrades : async (grades) => {
            try {
                const response = await axios.post(`${BASE_URL}/grade/addGrade`, { grades });
                return response.data;
            } catch (error) {
                console.error('Error saving grades:', error);
                throw error;
            }
        },

        getGradesByStudentId: async (studentId) => {
            try {
                const response = await axios.get(`${BASE_URL}/grade/studiantgrades/${studentId}`);
                return response.data;
            } catch (error) {
                console.error('Error fetching student grades:', error);
                throw error;
            }
        },

        getGradesByClassId: async (classId) => {
            try {
                const response = await axios.get(`${BASE_URL}/grade/gradesByClassId/${classId}`);
                return response.data;
            } catch (error) {
                console.error('Error fetching grades for class:', error);
                throw error;
            }
        },

}


export default gradeService;