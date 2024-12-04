"use client";

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "@/Services/Auth/authServices";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ReloadIcon } from "@radix-ui/react-icons";
import { ToastAction } from "@/components/ui/toast";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Custom validation
    if (!username || !password) {
      toast({
        variant: "destructive",
        title: "Champs requis manquants",
        description: !username
          ? "Veuillez entrer votre nom d'utilisateur."
          : "Veuillez entrer votre mot de passe.",
      });
      return;
    }

    setIsLoading(true);

    try {
      const result = await authService.login(username, password);

      if (result.success) {
        toast({
          title: "Connexion réussie",
          description: "Vous allez être redirigé vers le tableau de bord.",
        });
        setTimeout(() => navigate("/dashboard"), 1000);
      } else {
        throw new Error(
          result.error || "Nom d'utilisateur ou mot de passe incorrect."
        );
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur de connexion",
        description:
          error.message ||
          "Une erreur est survenue lors de la tentative de connexion.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col md:flex-row">
      {/* Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-100 p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">S'identifier</CardTitle>
            <CardDescription>
              Entrez votre nom d'utilisateur et votre mot de passe pour vous
              connecter.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Nom d'utilisateur</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Entrez votre nom d'utilisateur"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Entrez votre mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <ReloadIcon className="mr-2 h-4 w-4 animate-spin" />
                    Connexion en cours...
                  </>
                ) : (
                  "Se Connecter"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Welcome Section */}
      <div className="hidden md:flex w-full md:w-1/2 bg-black items-center justify-center text-white p-4">
        <h1 className="text-4xl font-bold text-center">Bienvenue</h1>
      </div>
    </div>
  );
}

export default Login;
