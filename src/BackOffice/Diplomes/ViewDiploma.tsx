import React from 'react';
import './Diploma.css'; 
import { useParams } from 'react-router-dom';
import { useDiplomaDetailsByStudentId, useDownloadDiplomaPDF ,useDeleteDiplomaById} from '@/hooks/useDiplome';
import { Trash, Download } from "lucide-react";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { useToast } from '@/hooks/use-toast';

export default function ViewDiploma() {
    const { studentId } = useParams();
    const { toast } = useToast();

    const { data, isLoading: loading, error } = useDiplomaDetailsByStudentId(studentId);
    const diplomas = data?.diplomas || [];
    const studentInfo = data?.student?.personalInfo || {};
    const { mutate: downloadDiploma } = useDownloadDiplomaPDF();
    const { mutate: deleteDiploma, isLoading: isDeleting } = useDeleteDiplomaById();
    const { refetch } = useDiplomaDetailsByStudentId(studentId);

    const handleDelete = (diplomaId) => {
        const confirmation = window.confirm("Êtes-vous sûr de vouloir supprimer ce diplôme ?");
        if (confirmation) {
            deleteDiploma(diplomaId, {
                onSuccess: () => {
                    toast({
                        title: "Diplôme supprimé !",
                        description: "Le diplôme a été supprimé avec succès.",
                    });
                },
                onError: (error) => {
                    toast({
                        title: "Erreur lors de la suppression du diplôme.",
                        description: error.response?.data?.message || "Une erreur s'est produite.",
                        variant: "destructive",
                    });
                },
            });
        }
    };

    if (loading) {
        return <div>Chargement des données...</div>;
    }

    if (error) {
        return <div>Erreur: {error.message || "Une erreur s'est produite."}</div>;
    }

    if (!diplomas || diplomas.length === 0) {
        return (
            <div>
                <p>
                    {studentInfo.firstName && studentInfo.lastName
                        ? `L'étudiant ${studentInfo.firstName} ${studentInfo.lastName} n'a pas encore de diplômes.`
                        : "Cet étudiant n'a pas encore de diplômes."}
                </p>
            </div>
        );
    }

    return (
        <div>
            {diplomas.map((diploma, index) => (
                <div key={index} className="diploma-container">
                    <div className="diploma-card">
                        <div className="diploma-body">
                            <h2 className="formation-name">{diploma.formationInfo?.name || "Nom de la formation non disponible"}</h2>
                            <p className="student-name">
                                {diploma.student?.personalInfo?.firstName || "Prénom non disponible"}{" "}
                                {diploma.student?.personalInfo?.lastName || "Nom non disponible"}
                            </p>
                            <p className="diploma-date">
                                {diploma.diploma?.dateIssued ? new Date(diploma.diploma.dateIssued).toLocaleDateString() : "Date non disponible"}
                            </p>
                        </div>

                        <div className="button-diploma">
                            <Tooltip>
                                <TooltipTrigger asChild>
                                     <Button
                                        variant="outline"
                                        onClick={() => handleDelete(diploma.diplomaId)}
                                        style={{ cursor: 'pointer', marginRight: '2px' }}
                                        disabled={isDeleting}
                                      >
                                        <Trash style={{ width: "20px", height: "20px", color: "hsl(0 73.7% 41.8%)" }} />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent side="top" className="text-white bg-gray-800">
                                    Supprimer ce diplôme
                                </TooltipContent>
                            </Tooltip>

                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="outline"
                                        onClick={() => downloadDiploma(diploma.diplomaId)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <Download style={{ width: "20px", height: "20px", color: "hsl(225.9 70.7% 40.2%)" }} />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent side="top" className="text-white bg-gray-800">
                                    Télécharger ce diplôme
                                </TooltipContent>
                            </Tooltip>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
