import axios from "axios"; 
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/grade";

//Add grades
export const useAddGrade = () => {
    return useMutation({
      mutationFn: async ({ gradesData }) => {
        if (!gradesData || gradesData.length === 0) throw new Error("Les données des notes sont requises");
  
        const { data } = await axios.post(`${url}/addGrade`, {
          grades: gradesData,
        });
        return data;
      },
      onSuccess: () => {
        toast.success("Notes ajoutées ou mises à jour avec succès !");
      },
      onError: (error) => {
        toast.error(`Erreur lors de l'enregistrement des notes : ${error.message}`);
      },
    });
  };

//get la liste des etudiants et les courses bu classId
  export const useGetClassAndFormation = (classId:string) => {
    return useQuery(
      ["getClassAndFormation", classId],
      async () => {
        if (!classId) throw new Error("L'ID de la classe est requis");
        const { data } = await axios.get(`${url}/EtudiantsCourses/${classId}`);
        return data;
      },
      {
        enabled: !!classId, 
        onSuccess: (data) => {
          // console.log("Données récupérées :", data);
          // toast.success("Données récupérées!");
        },
        onError: (error) => {
          console.error("Erreur lors de la récupération des données :", error.message);
        },
      }
    );
  };

//get grades by classId 
export const useGetGradesByClassId = (classId: string) => {
  return useQuery(['grades', classId], async () => {
    const response = await fetch(`${url}/gradesByClassId/${classId}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return []; 
      }
      throw new Error('Erreur lors de la récupération des notes.');
    }

    return response.json();
  });
};

//get grade by studentId
export const useGetGradesByStudentId = (studentId: string) => {
  return useQuery(['gradesByStudentId', studentId], async () => {
    const response = await fetch(`${url}/studiantgrades/${studentId}`);

    if (!response.ok) {
      if (response.status === 404) {
        return {}; // Retournez un objet vide si l'étudiant n'a pas de notes
      }
      throw new Error('Erreur lors de la récupération des notes par ID étudiant.');
    }

    return response.json();
  });
};