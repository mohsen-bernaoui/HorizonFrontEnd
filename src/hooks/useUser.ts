import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useToast } from "@/hooks/use-toast";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/user";

export const useGetUsers = () => {
    return useQuery("users", async () => {
        const { data } = await axios.get(`${url}/all`);
        return data;
    });
}

export const useAddUser = () => {
    const { toast } = useToast();
    const queryClient = useQueryClient();
    return useMutation(
        async (newUser) => {
            const { data } = await axios.post(`${url}/add`, newUser);
            return data;
        },
        {
            onSuccess: () => {
                toast({
                    title: "Utilisateur ajouté !",
                    description: "L'utilisateur a été ajouté avec succès.",
                });
                queryClient.invalidateQueries(["users"]);
            },
            onError: (error) => {
                toast({
                    title: "Erreur lors de l'ajout de l'utilisateur.",
                    description: error.response.data.message || "Une erreur s'est produite.",
                    variant: "destructive",
                });
                console.error("Error adding user:", error);
            },
        }
    );
};

export const useGetUserById = (username) => {
    return useQuery({
        queryKey: ["user", username],
        queryFn: async () => {
            if (!username) throw new Error("User ID is required");
            const { data } = await axios.get(`${url}/getById/${username}`);
            return data;
        },
        enabled: !!username,
    });
};

export const useUpdateUser = () => {
    const { toast } = useToast();
    const queryClient = useQueryClient();
    return useMutation(
        async ({ username, updatedUser }) => {
            const { data } = await axios.put(`${url}/update/${username}`, updatedUser);
            return data;
        },
        {
            onSuccess: () => {
                toast({
                    title: "Utilisateur mis à jour !",
                    description: "Les informations de l'utilisateur ont été mises à jour.",
                });
                queryClient.invalidateQueries(["users"]);
            },
            onError: (error) => {
                toast({
                    title: "Erreur lors de la mise à jour de l'utilisateur.",
                    description: error.response.data.message || "Une erreur s'est produite.",
                    variant: "destructive",
                });
                console.error("Error updating user:", error);
            },
        }
    );
};

export const useArchiveUser = () => {
    const { toast } = useToast();
    const queryClient = useQueryClient();
    return useMutation(
        async (usernames) => {
            const { data } = await axios.put(`${url}/archive`, { usernames });
            return data;
        },
        {
            onSuccess: () => {
                toast({
                    title: "Utilisateurs archivés !",
                    description: "Les utilisateurs ont été archivés avec succès.",
                });
                queryClient.invalidateQueries(["users"]);
            },
            onError: (error) => {
                toast({
                    title: "Erreur lors de l'archivage des utilisateurs.",
                    description: error.response.data.message || "Une erreur s'est produite.",
                    variant: "destructive",
                });
                console.error("Error archiving users:", error);
            },
        }
    );
};


export const useUpdateUserPassword = () => {
    const { toast } = useToast();
    const queryClient = useQueryClient();
    return useMutation(
        async ({ username, updatedUser }) => {
            const { data } = await axios.put(`${url}/updatePassword/${username}`, updatedUser);
            return data;
        },
        {
            onSuccess: () => {
                toast({
                    title: "Mot de passe mis à jour !",
                    description: "Le mot de passe a été mis à jour avec succès.",
                });
                queryClient.invalidateQueries(["users"]);
            },
            onError: (error) => {
                toast({
                    title: "Erreur lors de la mise à jour du mot de passe.",
                    description: error.response.data.message || "Une erreur s'est produite.",
                    variant: "destructive",
                });
                console.error("Error updating user password:", error);
            },
        }
    );
};

export const useUnarchiveUser = () => {
    const { toast } = useToast();
    const queryClient = useQueryClient();
    return useMutation(
        async (username) => {
            const { data } = await axios.delete(`${url}/unarchive/${username}`);
            return data;
        },
        {
            onSuccess: () => {
                toast({
                    title: "Utilisateur désarchivé !",
                    description: "L'utilisateur a été désarchivé avec succès.",
                });
                queryClient.invalidateQueries(["users"]);
            },
            onError: (error) => {
                toast({
                    title: "Erreur lors de la désarchivage de l'utilisateur.",
                    description: error.response.data.message || "Une erreur s'est produite.",
                    variant: "destructive",
                });
                console.error("Error unarchiving user:", error);
            },
        }
    );
};

export const useUpdateStatusUser = () => {
    const { toast } = useToast();
    const queryClient = useQueryClient();
    return useMutation(
        async ({ updatedUser, username }) => {
            const { data } = await axios.put(`${url}/updateStatus/${username}`, updatedUser);
            return data;
        },
        {
            onSuccess: () => {
                toast({
                    title: "Statut de l'utilisateur mis à jour !",
                    description: "Le statut de l'utilisateur a été mis à jour avec succès.",
                });
                queryClient.invalidateQueries(["users"]);
            },
            onError: (error) => {
                toast({
                    title: "Erreur lors de la mise à jour du statut.",
                    description: error.response.data.message || "Une erreur s'est produite.",
                    variant: "destructive",
                });
                console.error("Error updating user status:", error);
            },
        }
    );
};
