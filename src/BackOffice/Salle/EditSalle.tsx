import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUpdateSalle } from "@/Services/Salle/salleService";
import toast from "react-hot-toast";
import { CheckCircle, XCircle } from "lucide-react"; // Import icons

interface EditSalleProps {
  salle: { _id: string; nameSalle: string };
  onCancel: () => void;
}

const EditSalle = ({ salle, onCancel }: EditSalleProps) => {
  const [nameSalle, setNameSalle] = useState(salle.nameSalle);
  const updateSalle = useUpdateSalle();

  useEffect(() => {
    console.log("Editing Salle:", salle);
  }, [salle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nameSalle.trim()) {
      toast.error("Le nom de la salle est requis !");
      return;
    }

    if (!salle._id) {
      toast.error("ID de la salle non trouvé !");
      return;
    }

    updateSalle.mutate(
      { id: salle._id, nameSalle },
      {
        onSuccess: () => {
          toast.success("Salle modifiée avec succès !");
          onCancel();
        },
        onError: (error) => {
          toast.error("Erreur lors de la modification de la salle.");
          console.error(error);
        },
      }
    );
  };

  return (
    <Card className="mx-auto mt-12 max-w-lg bg-white p-6 rounded-lg shadow-md">
      <CardHeader>
        <CardTitle>Modifier le nom de la salle</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="nameSalle" className="block text-sm font-medium">
              Nom de la Salle
            </label>
            <Input
              id="nameSalle"
              value={nameSalle}
              onChange={(e) => setNameSalle(e.target.value)}
              placeholder="Entrez le nouveau nom de la salle"
              required
            />
          </div>
          <div className="flex justify-between">
            {/* Annuler button with icon and custom color */}
            <Button 
              type="button" 
              onClick={onCancel} 
              className="w-1/3 bg-red-600 text-white hover:bg-red-700 flex items-center justify-center space-x-2"
            >
              <XCircle size={20} /> {/* XCircle icon for cancel */}
              <span>Annuler</span>
            </Button>

            {/* Confirmer button with icon and custom color */}
            <Button 
              type="submit" 
              className="w-1/3 bg-green-600 text-white hover:bg-green-700 flex items-center justify-center space-x-2"
            >
              <CheckCircle size={20} /> {/* CheckCircle icon for confirm */}
              <span>Confirmer</span>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default EditSalle;
