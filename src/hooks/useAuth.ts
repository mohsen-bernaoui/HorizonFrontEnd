import axios from "axios";
import { useMutation } from "react-query";
import { useToast } from "@/hooks/use-toast";

const url = "https://horizon-back-end-git-main-mohsen-bernaouis-projects.vercel.app/user";

export const useLogin = () => {
    const { toast } = useToast();

    return useMutation(
        async (credentials: { username: string; password: string }) => {
            const { data } = await axios.post(`${url}/login`, credentials);
            const { token } = data;
            localStorage.setItem("token", token);
            window.location.reload();
            return data;
        },
        {
            onSuccess: () => {
                toast({
                    title: "Bienvenue !",
                    description: "Vous êtes maintenant connecté.",
                });
            },
            onError: (error) => {
                toast({
                    title: "Erreur lors de la connexion.",
                    description: error.response?.data?.message || "Une erreur s'est produite.",
                    variant: "destructive",
                });
                console.error("Login Error:", error);
            },
        }
    );
};

export const useLogout = () => {
    const { toast } = useToast();

    return useMutation(
        async () => {
            await axios.get(`${url}/logout`);
            localStorage.removeItem("token");
            window.location.reload();
        },
        {
            onSuccess: () => {
                toast({
                    title: "Déconnexion réussie !",
                    description: "Vous êtes maintenant déconnecté.",
                });
            },
            onError: (error) => {
                toast({
                    title: "Erreur lors de la déconnexion.",
                    description: error.response?.data?.message || "Une erreur s'est produite.",
                    variant: "destructive",
                });
                console.error("Logout Error:", error);
            },
        }
    );
};