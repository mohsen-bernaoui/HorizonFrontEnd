import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useStudentAbsences ,useUpdateAbsenceReason } from "@/hooks/useAbsences";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Select, SelectItem, SelectContent, SelectTrigger } from "@/components/ui/select";
import { Tooltip,TooltipTrigger,TooltipContent } from "@/components/ui/tooltip";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CircleCheck,CircleSlash2, Pencil } from 'lucide-react';
import { useForm, FormProvider } from "react-hook-form";



const raisonOp = [
  { value: "Justifiée", label: "Justifiée" },
  { value: "Non Justifiée", label: "Non Justifiée" },
];

const formatDate = (date) => new Date(date).toLocaleDateString();
const formatTime = (time) => time.slice(0, 5);

export default function ViewAbsences() {
  const { studentId } = useParams();
  const { data: fetchedData, isLoading, error } = useStudentAbsences(studentId);
  const [localData, setLocalData] = useState({ absences: [], totalAbsences: 0 }); 
  const [editReasonRowId, setEditReasonRowId] = useState(null);
  const [newReason, setNewReason] = useState("");
  const { control, handleSubmit } = useForm();
  const updateAbsenceReasonMutation = useUpdateAbsenceReason();
  

  const methods = useForm();
 

const absencesData = localData.absences.length ? localData.absences : fetchedData?.absences || [];
// const totalAbsences = localData.totalAbsences || fetchedData?.totalAbsences || 0;
const { groupedAbsences = [], totalAbsences = 0 } = fetchedData || {};



  const handleEditClick = (rowId, currentReason) => {
    setEditReasonRowId(rowId);
    setNewReason(currentReason);
  };

  const handleCancelClick = () => {
    setEditReasonRowId(null);
    setNewReason("");
  };

  const handleConfirmClick = async (absenceId) => {
    try {
      await updateAbsenceReasonMutation.mutateAsync({ absenceId, newReason });
      setEditReasonRowId(null);

      // Update local data
      const updatedData = absencesData.map((absence) =>
        absence.id === absenceId ? { ...absence, reason: newReason } : absence
      );
      setLocalData({ ...localData, absences: updatedData });
    } catch (error) {
      console.error("Error updating reason:", error);
    }
  };
  

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Erreur lors de la récupération des absences.</p>;

  return (
    <div>
    <FormProvider {...methods}>
    <Card className="mt-10 bg-white px-9 flex justify-center items-center p-10 rounded-lg shadow-md mx-8">
      <form className="w-full max-w-full">
        
          <div className="relative flex items-center justify-between pt-4">
            <div className="text-xl font-bold text-navy-700 dark:text-white">
              <p>Total Absences: {totalAbsences}</p>
            </div>
          </div>

          <div className="mt-8">
            {groupedAbsences.map((formation) => (
              <div key={formation.formationName} className="mb-10">
                <h3 className="text-lg font-bold text-gray-800">
                  Formation: {formation.formationName} | Niveau: {formation.formationLevel} | Classe: {formation.classLevel}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Total Absences pour cette formation : {formation.totalAbsences}
                </p>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course Name</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Raison</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {formation.absences.map((absence) => (
                      <TableRow key={absence.id}>
                        <TableCell>{absence.courseName}</TableCell>
                        <TableCell>
                          {absence.absencesDetails.map((detail) => formatDate(detail.day)).join(", ")}
                        </TableCell>
                        <TableCell>
                          {absence.absencesDetails
                            .flatMap((detail) =>
                              detail.times.map(
                                (time) =>
                                  `${formatTime(time.timeStart)} - ${formatTime(time.timeEnd)}`
                              )
                            )
                            .join(", ")}
                        </TableCell>
                        <TableCell>
                          {editReasonRowId === absence.id ? (
                            <div className="flex items-center space-x-4">
                              <Select
                                value={newReason}
                                onValueChange={(selectedValue) => setNewReason(selectedValue)}
                              >
                                <SelectTrigger className="text-black bg-white">
                                  <span>{newReason || absence.reason}</span>
                                </SelectTrigger>
                                <SelectContent>
                                  {raisonOp.map((option) => (
                                    <SelectItem key={option.value} value={option.value}>
                                      {option.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          ) : (
                            <span>{absence.reason}</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {editReasonRowId === absence.id ? (
                            <div className="flex items-center space-x-4">
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <button
                                    className="text-green-500 text-xl cursor-pointer"
                                    onClick={() => handleConfirmClick(absence.id)}
                                  >
                                    <CircleCheck style={{ width: "24px", height: "24px" }}/>
                                  </button>
                                </TooltipTrigger>
                                <TooltipContent>Confirmer le choix</TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <button
                                    className="text-red-500 text-xl cursor-pointer"
                                    onClick={handleCancelClick}
                                  >
                                    <CircleSlash2 style={{ width: "22px", height: "22px" }} />
                                  </button>
                                </TooltipTrigger>
                                <TooltipContent>Annuler</TooltipContent>
                              </Tooltip>
                            </div>
                          ) : (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <button
                                  className="text-gray-600 text-xl cursor-pointer"
                                  onClick={() => handleEditClick(absence.id, absence.reason)}
                                >
                                  <Pencil style={{ width: "24px", height: "24px" ,color: "hsl(20.5 90.2% 48.2%)"}} />
                                </button>
                              </TooltipTrigger>
                              <TooltipContent>Mise à jour le raison</TooltipContent>
                            </Tooltip>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ))}
          </div>
       
      </form>
      </Card>
    </FormProvider>
  </div>
  );
};


