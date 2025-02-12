import axios from "axios"; 
import { useQuery, useMutation, useQueryClient } from "react-query";
import toast from "react-hot-toast";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/absence";

// récupérer la liste des étudiants par ID de classe
export const useStudentsByClass = (classId) => {
    return useQuery({
      queryKey: ["students", classId], 
      queryFn: async () => {
        if (!classId) throw new Error("Class ID is required");
        const { data } = await axios.get(`${url}/etudiantsbyclassId/${classId}`);
        return data;
      },
      onError: (error) => {
        toast.error("Error fetching students by class");
      },
      enabled: !!classId, 
    });
  };

  // ajouter des absences
export const useAddAbsence = () => {
    return useMutation({
      mutationFn: async ({ classId, attendance, timeStart, timeEnd, courseName, dayScheme }) => {
        if (!classId) throw new Error("Class ID is required");
        const { data } = await axios.post(`${url}/ajouterAbsence/${classId}`, {
          attendance,
          timeStart,
          timeEnd,
          courseName,
          dayScheme,
        });
        return data;
      },
      onSuccess: () => {
        toast.success("Absences enregistrées avec succès !");
      },
      onError: (error) => {
        toast.error("Erreur lors de l'enregistrement des absences !");
      },
    });
  };

  //récupérer les cours par ID de classe
export const useClassCourses = (classId) => {
    return useQuery({
      queryKey: ["courses", classId],
      queryFn: async () => {
        if (!classId) throw new Error("Class ID is required");
        const { data } = await axios.get(`${url}/coursByClassId/${classId}`);
        return data.courses; 
        
      },
      onError: (error) => {
        toast.error("Error fetching class courses");
        
      },
      enabled: !!classId, 
    });
  };

  //afficher la liste des absences by student
  export const useStudentAbsences = (studentId) => {
    return useQuery({
      queryKey: ["absences", studentId],
      queryFn: async () => {
        if (!studentId) throw new Error("Student ID is required");
        const { data } = await axios.get(`${url}/afficheAbsence/${studentId}`);
        return data; // Retourne les absences et le total
      },
      onError: (error) => {
        toast.error("Error fetching student absences");
      },
      enabled: !!studentId, // Le hook ne s'exécute que si `studentId` est défini
    });
  };

  
  //update raison of absence 
  export const useUpdateAbsenceReason = () => {
    return useMutation({
      mutationFn: async ({ absenceId, newReason }) => {
        if (!absenceId) throw new Error("Absence ID is required");
        if (!newReason) throw new Error("New reason is required");
  
        const { data } = await axios.put(`${url}/updateRaison/${absenceId}`, {
          reason: newReason,
        });
  
        return data; 
      },
      onSuccess: (data) => {
        toast.success("Absence reason updated successfully!");
      },
      onError: (error) => {
        toast.error("Échec de la modification du raison. Veuillez réessayer.");
      },
    });
  };