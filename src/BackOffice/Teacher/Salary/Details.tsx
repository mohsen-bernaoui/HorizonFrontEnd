import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter } from "@/components/ui/dialog";
import { useFetchSalaryById } from "@/hooks/useSalary";
import React from "react";

const Payslip = ({ isOpen, onClose, salaryId }) => {
  const { data: salary, isLoading, isError } = useFetchSalaryById(salaryId);
  const baseSalary =
    salary?.teacherId?.salaryInfo?.hourlyRate *
    salary?.teacherId?.salaryInfo?.workHours;
  const totalBonuses =
    salary?.details?.bonuses.reduce((sum, bonus) => sum + bonus.amount, 0) || 0;
  const totalDeductions =
    salary?.details?.deductions.reduce(
      (sum, deduction) => sum + deduction.amount,
      0
    ) || 0;
  const totalSalary = baseSalary + totalBonuses - totalDeductions;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatDateToMonthYear = (date) => {
    return new Date(date)
      .toLocaleDateString("fr-FR", { year: "numeric", month: "short" })
      .replace(".", "")
      .toUpperCase();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto p-3 rounded-md shadow border border-gray-200 bg-white text-sm">
        <div className="mb-2">
          <h2 className="text-base font-semibold">Informations Enseignant</h2>
          <table className="w-full border-collapse border text-left text-xs">
            <tbody>
              <tr>
                <td className="border px-2 py-1 font-medium">Nom</td>
                <td className="border px-2 py-1">
                  {salary?.teacherId?.personalInfo?.firstName}{" "}
                  {salary?.teacherId?.personalInfo?.lastName}
                </td>
              </tr>
              <tr>
                <td className="border px-2 py-1 font-medium">Département</td>
                <td className="border px-2 py-1">
                  {salary?.teacherId?.employmentInfo?.formation?.name}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mb-2">
          <h2 className="text-base font-semibold">Détails du Salaire</h2>
          <table className="w-full border-collapse border text-left text-xs">
            <tbody>
              <tr>
                <td className="border px-2 py-1 font-medium">Mois</td>
                <td className="border px-2 py-1">
                  {formatDateToMonthYear(salary?.month)}
                </td>
              </tr>
              <tr>
                <td className="border px-2 py-1 font-medium">
                  Date de paiement
                </td>
                <td className="border px-2 py-1">
                  {salary?.paymentDate
                    ? formatDate(salary?.paymentDate)
                    : "N/A"}
                </td>
              </tr>
              <tr>
                <td className="border px-2 py-1 font-medium">
                  Méthode de paiement
                </td>
                <td className="border px-2 py-1">{salary?.method}</td>
              </tr>
              <tr>
                <td className="border px-2 py-1 font-medium">Statut</td>
                <td
                  className={`border px-2 py-1 ${
                    new Date(salary?.paymentDate) < new Date()
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {new Date(salary?.paymentDate) < new Date()
                    ? "Payé"
                    : "Non payé"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div>
          <h2 className="text-base font-semibold">Détails du Paiement</h2>
          <table className="w-full border-collapse border text-left text-xs">
            <thead>
              <tr>
                <th className="border px-2 py-1">Catégorie</th>
                <th className="border px-2 py-1">Détails</th>
                <th className="border px-2 py-1">Montant</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-2 py-1 font-medium">
                  Salaire de base
                </td>
                <td className="border px-2 py-1"></td>
                <td className="border px-2 py-1">{baseSalary} DT</td>
              </tr>
              {salary?.details?.bonuses?.length ? (
                salary.details.bonuses.map((bonus, index) => (
                  <tr key={index}>
                    <td className="border px-2 py-1">
                      {index === 0 && "Primes"}
                    </td>
                    <td className="border px-2 py-1">{bonus.reason}</td>
                    <td className="border px-2 py-1">{bonus.amount} DT</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="border px-2 py-1" colSpan="3">
                    Aucune prime disponible.
                  </td>
                </tr>
              )}
              {salary?.details?.deductions?.length ? (
                salary.details.deductions.map((deduction, index) => (
                  <tr key={index}>
                    <td className="border px-2 py-1">
                      {index === 0 && "Déductions"}
                    </td>
                    <td className="border px-2 py-1">{deduction.reason}</td>
                    <td className="border px-2 py-1">{deduction.amount} DT</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="border px-2 py-1" colSpan="3">
                    Aucune déduction disponible.
                  </td>
                </tr>
              )}
              <tr>
                <td className="border px-2 py-1 font-medium" colSpan="2">
                  Salaire total
                </td>
                <td className="border px-2 py-1 font-bold">{totalSalary} DT</td>
              </tr>
            </tbody>
          </table>
        </div>

        <DialogFooter className="flex justify-end mt-2">
          <Button
            className="bg-gray-100 text-gray-700 hover:bg-gray-200 rounded px-3 py-1 text-xs"
            onClick={onClose}
          >
            Fermer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default Payslip;
