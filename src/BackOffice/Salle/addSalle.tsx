import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAddSalle } from "@/Services/Salle/salleService";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AddSalle = () => {
  const [nameSalle, setNameSalle] = useState("");
  const addSalle = useAddSalle();
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nameSalle.trim()) {
      toast.error("Le nom de la salle est requis !");
      return;
    }

    addSalle.mutate(
      { nameSalle, dateCreated: new Date().toISOString() },
      {
        onSuccess: () => {
          setNameSalle("");
          toast.success("Salle ajoutée avec succès !");

          navigate("/Salles");
        },
        onError: (error) => {
          toast.error(
            "Erreur : " + error.response?.data?.error ||
              "Une erreur est survenue"
          );
        },
      }
    );
  };

  return (
    <div className="mx-auto mt-12 max-w-lg bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-center mb-6">
        Ajouter une Salle
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nameSalle" className="block text-sm font-medium">
            Nom de la Salle
          </label>
          <Input
            id="nameSalle"
            value={nameSalle}
            onChange={(e) => setNameSalle(e.target.value)}
            placeholder="Entrez le nom de la salle"
            required
          />
        </div>

        {/* Updated Button with customized colors */}
        <Button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <Plus /> <span>Ajouter</span>
        </Button>
      </form>
    </div>
  );
};

export default AddSalle;
