import axios from "axios";
import { useMutation } from "react-query";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { API_URL } from "@/lib/api";

const url = `${API_URL}/user`;

export const useLogin = () => {
    const { toast } = useToast();
    const navigate = useNavigate();
    return useMutation(
        async (credentials: { username: string; password: string }) => {
            const { data } = await axios.post(`${url}/login`, credentials, { withCredentials: true });
            const { token } = data;
            localStorage.setItem("token", token);
            return data;
        },
        {
            onSuccess: () => {
                toast({
                    title: "Bienvenue !",
                    description: "Vous êtes maintenant connecté.",
                });
                navigate("/Classe");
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
    const navigate = useNavigate();
    return useMutation(
        async () => {
            await axios.get(`${url}/logout`);
            localStorage.removeItem("token");
        },
        {
            onSuccess: () => {
                toast({
                    title: "Déconnexion réussie !",
                    description: "Vous êtes maintenant déconnecté.",
                });
                navigate("/login");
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