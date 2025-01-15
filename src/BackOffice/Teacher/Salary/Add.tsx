import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAddSalary } from "@/hooks/useSalary";
import { Minus, Plus } from "lucide-react";

const formSchema = z.object({
  method: z.string().min(1, { message: "Le mode de paiement est requis" }),
  paymentDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Format de date invalide" }),
  month: z.string().min(1, { message: "Le mois est requis" }),
  details: z.object({
    bonuses: z
      .array(
        z.object({
          amount: z
            .string()
            .regex(/^\d*\.?\d+$/, {
              message: "Le montant doit être un nombre valide",
            })
            .optional(),
          reason: z
            .string()
            .min(1, { message: "La raison est requise" })
            .optional(),
        })
      )
      .max(5, { message: "Un maximum de 5 primes est autorisé" })
      .optional(),
    deductions: z
      .array(
        z.object({
          amount: z
            .string()
            .regex(/^\d*\.?\d+$/, {
              message: "Le montant doit être un nombre valide",
            })
            .optional(),
          reason: z
            .string()
            .min(1, { message: "La raison est requise" })
            .optional(),
        })
      )
      .max(5, { message: "Un maximum de 5 déductions est autorisé" })
      .optional(),
  }),
});

export default function AddSalaryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const { userId } = useParams();
  const addSalary = useAddSalary();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      method: "",
      paymentDate: "",
      month: "",
      details: {
        bonuses: [], // Initialize as an empty array
        deductions: [], // Initialize as an empty array
      },
    },
  });

  const {
    fields: bonusFields,
    append: addBonus,
    remove: removeBonus,
  } = useFieldArray({
    control: form.control,
    name: "details.bonuses",
  });

  const {
    fields: deductionFields,
    append: addDeduction,
    remove: removeDeduction,
  } = useFieldArray({
    control: form.control,
    name: "details.deductions",
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const updatedValues = {
      ...values,
      details: {
        bonuses: values.details.bonuses.map((bonus) => ({
          ...bonus,
          amount: parseFloat(bonus.amount),
        })),
        deductions: values.details.deductions.map((deduction) => ({
          ...deduction,
          amount: parseFloat(deduction.amount),
        })),
      },
    };
    const formData = { ...updatedValues, teacherId: userId };
    console.log(formData);

    addSalary.mutate(formData, {
      onSuccess: () => {
        form.reset();
        setTimeout(() => {
          setIsOpen(false);
        }, 2000);
      },
      onError: (error) => {
        console.error("Erreur lors de l'ajout de l'enseignant:", error);
      },
    });
  }

  return (
    <>
      <Button
        className="w-1/5 flex items-center justify-center px-4 py-2 rounded-md bg-blue-600 text-white shadow hover:bg-blue-700"
        onClick={() => setIsOpen(true)}
      >
        Ajouter un Salaire
      </Button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 relative">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>
            <h1 className="text-2xl font-bold mb-4 text-center">
              Ajouter un Salaire
            </h1>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="grid gap-4"
              >
                {/* Basic Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="method"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mode de Paiement</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Sélectionnez un mode" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Virement Bancaire">
                              Virement Bancaire
                            </SelectItem>
                            <SelectItem value="Chèque">Chèque</SelectItem>
                            <SelectItem value="Espèces">Espèces</SelectItem>
                            <SelectItem value="Autre">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="paymentDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date de Paiement</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Month */}
                <FormField
                  control={form.control}
                  name="month"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mois</FormLabel>
                      <Input
                        type="month" // Set input type to "month"
                        placeholder="Ex: 2025-01" // Optional placeholder to guide users
                        {...field}
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Dynamic Bonuses */}
                <div>
                  <FormLabel>Primes</FormLabel>
                  <div className="space-y-2">
                    {bonusFields.map((field, index) => (
                      <div
                        key={field.id}
                        className="flex items-center gap-2 mb-2"
                      >
                        <FormControl>
                          <Input
                            placeholder="Montant (Ex: 200.00)"
                            {...form.register(
                              `details.bonuses.${index}.amount`
                            )}
                          />
                        </FormControl>
                        <FormControl>
                          <Input
                            placeholder="Raison"
                            {...form.register(
                              `details.bonuses.${index}.reason`
                            )}
                          />
                        </FormControl>
                        <Button
                          type="button"
                          onClick={() => removeBonus(index)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3"
                        >
                          <Minus />
                        </Button>
                      </div>
                    ))}
                    {bonusFields.length < 5 && (
                      <div className="flex justify-end mt-2">
                        <Button
                          type="button"
                          onClick={() => addBonus({ amount: "", reason: "" })}
                          className="bg-green-500 hover:bg-green-600 text-white px-3"
                        >
                          <Plus />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Dynamic Deductions */}
                <div>
                  <FormLabel>Déductions</FormLabel>
                  {deductionFields.map((field, index) => (
                    <div
                      key={field.id}
                      className="flex items-center gap-2 mb-2"
                    >
                      <FormControl>
                        <Input
                          placeholder="Montant (Ex: 50.00)"
                          {...form.register(
                            `details.deductions.${index}.amount`
                          )}
                        />
                      </FormControl>
                      <FormControl>
                        <Input
                          placeholder="Raison"
                          {...form.register(
                            `details.deductions.${index}.reason`
                          )}
                        />
                      </FormControl>
                      <Button
                        type="button"
                        onClick={() => removeDeduction(index)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3"
                      >
                        <Minus />
                      </Button>
                    </div>
                  ))}
                  {deductionFields.length < 5 && (
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        onClick={() => addDeduction({ amount: "", reason: "" })}
                        className="bg-green-500 hover:bg-green-600 text-white px-3"
                      >
                        <Plus />
                      </Button>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="w-full flex justify-center items-center">
                  <Button type="submit" className="w-1/6">
                    Ajouter
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      )}
    </>
  );
}
