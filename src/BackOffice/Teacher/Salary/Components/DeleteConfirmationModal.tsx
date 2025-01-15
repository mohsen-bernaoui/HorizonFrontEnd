import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogHeader,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";

const DeleteSalaryConfirmationDialog = ({
  isOpen,
  onClose,
  onConfirm,
  selectedSalaries,
}) => {
  function formatDateToMonthYear(date) {
    const options = { year: "numeric", month: "long" };
    let formattedDate = new Date(date).toLocaleDateString("fr-FR", options);
    formattedDate =
      formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
    return formattedDate.replace(" ", ", ");
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg mx-auto p-6 rounded-lg shadow-lg border border-gray-200 bg-white">
        <DialogTitle>
          <h2 className="text-xl font-bold text-gray-800">
            Confirmer la Suppression
          </h2>
        </DialogTitle>
        <div className="py-4">
          <p className="mb-4 text-gray-600">
            Êtes-vous sûr de vouloir supprimer les enseignants suivants ? Cette
            action est <span className="font-semibold text-red-500">irréversible</span>.
          </p>
          <div className="border rounded-lg p-3 bg-gray-50">
            <ul
              className="list-disc pl-5 space-y-1 max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
            >
              {selectedSalaries.map((salary) => (
                <li
                  key={salary?._id}
                  className="text-gray-700 font-medium"
                >
                  {formatDateToMonthYear(salary?.month)}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <DialogFooter className="flex justify-end space-x-3">
          <Button
            className="bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-md px-4 py-2"
            onClick={onClose}
          >
            Annuler
          </Button>
          <Button
            className="bg-red-500 text-white hover:bg-red-600 rounded-md px-4 py-2"
            onClick={onConfirm}
          >
            Confirmer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteSalaryConfirmationDialog;
