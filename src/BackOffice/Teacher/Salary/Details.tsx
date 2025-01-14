import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dialog, DialogContent, DialogFooter } from "@/components/ui/dialog";
import { useFetchSalaryById } from "@/hooks/useSalary";
import React from "react";

const Payslip = ({ isOpen, onClose, salaryId }) => {
  const { data: salary, isLoading, isError } = useFetchSalaryById(salaryId);

  const { teacher, method, paymentDate, month, paid, details, dateCreated } =
    salary;

  const baseSalary = teacher?.hourlyRate * teacher?.hours;
  const totalBonuses =
    details?.bonuses.reduce((sum, bonus) => sum + bonus.amount, 0) || 0;
  const totalDeductions =
    details?.deductions.reduce((sum, deduction) => sum + deduction.amount, 0) ||
    0;
  const totalSalary = baseSalary + totalBonuses - totalDeductions;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const formatMonthYear = (date) =>
    new Date(date).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
    });

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg mx-auto p-6 rounded-lg shadow-lg border border-gray-200 bg-white">
        <Card className="max-w-3xl mx-auto border shadow-lg p-6">
          <CardHeader>
            <CardTitle className="text-center text-xl font-bold">
              Payslip
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Teacher Information</h2>
              <table className="w-full border-collapse border border-gray-300 text-left mt-2">
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">
                      Name
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {teacher?.firstName} {teacher?.lastName}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">
                      Department
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {teacher?.department}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold">Salary Details</h2>
              <table className="w-full border-collapse border border-gray-300 text-left mt-2">
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">
                      Month
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {formatMonthYear(month)}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">
                      Payment Date
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {paymentDate ? formatDate(paymentDate) : "N/A"}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">
                      Base Salary
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {baseSalary} DT
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">
                      Method
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {method}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">
                      Status
                    </td>
                    <td
                      className={`border border-gray-300 px-4 py-2 ${
                        paid ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {paid ? "Paid" : "Unpaid"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {details && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold">Additional Details</h2>
                <table className="w-full border-collapse border border-gray-300 text-left mt-2">
                  <thead>
                    <tr>
                      <th className="border border-gray-300 px-4 py-2">Type</th>
                      <th className="border border-gray-300 px-4 py-2">
                        Reason
                      </th>
                      <th className="border border-gray-300 px-4 py-2">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {details.bonuses.map((bonus, index) => (
                      <tr key={`bonus-${index}`}>
                        <td className="border border-gray-300 px-4 py-2">
                          Bonus
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {bonus.reason}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {bonus.amount} DT
                        </td>
                      </tr>
                    ))}
                    {details.deductions.map((deduction, index) => (
                      <tr key={`deduction-${index}`}>
                        <td className="border border-gray-300 px-4 py-2">
                          Deduction
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {deduction.reason}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {deduction.amount} DT
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mb-6">
              <h2 className="text-lg font-semibold">Total Salary</h2>
              <table className="w-full border-collapse border border-gray-300 text-left mt-2">
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">
                      Total Salary
                    </td>
                    <td className="border border-gray-300 px-4 py-2 font-bold">
                      {totalSalary} DT
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>

          <CardFooter className="text-center text-sm text-gray-500">
            <p>Date Created: {formatDate(dateCreated)}</p>
          </CardFooter>
        </Card>
        <DialogFooter className="flex justify-end space-x-3">
        <Button
            className="bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-md px-4 py-2"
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
