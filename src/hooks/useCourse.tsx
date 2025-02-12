import axios from "axios"; 
import { useQuery,useMutation,useQueryClient} from "react-query";
import toast from "react-hot-toast";


const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/course";



//get all courses
export const useCourses = () => {
  return useQuery({
    queryKey: ["Courses"],
    queryFn: async () => {
      const { data } = await axios.get(`${url}/getAllCourses`);
      return data;
    },
    onError: (error) => {
      console.error("Error fetching Courses:", error);
    },
  });
};
//add course
export const useAddCourse = () => {
  return useMutation({
    mutationFn: async (newCourse) => {
      const { data } = await axios.post(`${url}/addCourse`, newCourse);
      return data;
    },
    onSuccess: () => {
      toast.success("Cours ajouté avec succès !");
    },
    onError: (error) => {
      console.error("Error adding course:", error);
    },
  });
};


//supprimer une liste des cours 
type DeleteCoursesParams = {
  ids: string[]; 
};
export const useDeleteCourse = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async ({ ids }: DeleteCoursesParams) => {
      const { data } = await axios.post(`${url}/deleteCourses`,  { ids });
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Cours(s) supprimé(s) avec succès !");
        queryClient.invalidateQueries(["courses"]); 
      },
      onError: (error) => {
        console.error("Erreur lors de la suppression des cours :", error);
        toast.error("Échec de la suppression des cours. Veuillez réessayer.");
      },
    }
  );
};

//update cours by id
export interface UpdateCourseParams {
  id: string;
  updates: {
    name?: string;
    description?: string;
    [key: string]: any;
  };
}

export const useUpdateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async ({ id, updates }: UpdateCourseParams) => {
      const { data } = await axios.put(`${url}/updateCourse/${id}`, updates);
      return data;
    },
    {
      onSuccess: () => {
        toast.success("Cours mis à jour avec succès !");
        queryClient.invalidateQueries(["courses"]); 3
      },
      onError: (error) => {
        console.error("Erreur lors de la mise à jour du cours :", error);
        toast.error("Échec de la mise à jour du cours. Veuillez réessayer.");
      },
    }
  );
};

//get  cours by id
export const useCourseById = (id: string) => {
  return useQuery({
    queryKey: ["course", id], 
    queryFn: async () => {
      const { data } = await axios.get(`${url}/getCourse/${id}`); 
      return data;
    },
    onError: (error) => {
      console.error(`Erreur lors de la récupération du cours avec l'ID ${id} :`, error);
    },
    enabled: !!id, 
  });
};




