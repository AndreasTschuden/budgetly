"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  RecurringTransactionFormValues,
  recurringTransactionSchema,
} from "@/lib/zod";
import { createRecurringTransaction } from "@/actions/recurring-transactions";

const frequencyOptions = [
  { value: "DAILY", label: "Täglich" },
  { value: "WEEKLY", label: "Wöchentlich" },
  { value: "MONTHLY", label: "Monatlich" },
  { value: "YEARLY", label: "Jährlich" },
];

type Frequency = RecurringTransactionFormValues["frequency"]

const CreateRecurringTransactionsForm = ({
  categories,
}: {
  categories: CategoriesFetchType;
}) => {
  const [error, setError] = useState<string>("");

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<RecurringTransactionFormValues>({
    resolver: zodResolver(recurringTransactionSchema),
    defaultValues: {
      type: "EXPENSE",
      category: "",
      amount: 0,
      frequency: "MONTHLY",
      interval: 1,
      startDate: "",
      endDate: "",
      description: "",
    },
  });
  const selectedType = watch("type");

  const onSubmit = async (data: RecurringTransactionFormValues) => {
    setError("");

    try {
      await createRecurringTransaction(data);
      reset();
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Fehler beim Anlegen der wiederkehrenden Transaktion";
      setError(message);
    }
  };

  const today = () => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  const Box = ({
    type,
    label,
    className,
  }: {
    type: "INCOME" | "EXPENSE";
    label: string;
    className: string;
  }) => (
    <div
      onClick={() => setValue("type", type)}
      className={`flex-1 cursor-pointer p-10 flex items-center justify-center rounded-lg font-bold text-xl transition-transform transform ${
        selectedType === type ? "scale-105 shadow-lg" : "opacity-30"
      } ${className}`}
    >
      {label}
    </div>
  );

  return (
    <>
      <h2 className="text-2xl font-semibold">Wiederkehrende Transaktion</h2>
      <p className="mb-5 text-gray-500">
        Plane automatische Einnahmen oder Ausgaben, die regelmäßig ausgeführt
        werden sollen.
      </p>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="w-full min-h-screen flex flex-col">
        <div className="flex w-full max-w-4xl gap-6 mb-8">
          <Box
            type="INCOME"
            label="INCOME"
            className="border-2 border-green-500 text-green-500"
          />
          <Box
            type="EXPENSE"
            label="EXPENSE"
            className="border-2 border-red-500 text-red-500"
          />
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full max-w-4xl flex flex-col gap-6"
        >
          <div className="flex flex-col space-y-2">
            <Label htmlFor="amount">Betrag</Label>
            <div className="flex gap-2">
              <div
                className={`flex border border-gray-200 shadow-xs rounded-sm w-10 items-center justify-center ${
                  errors.amount && "border-red-500"
                }`}
              >
                <strong>€</strong>
              </div>
              <Input
                id="amount"
                type="number"
                step="0.01"
                {...register("amount", { valueAsNumber: true })}
                className={errors.amount && "border-red-500"}
              />
            </div>
            {errors.amount && (
              <p className="text-sm text-destructive">
                {errors.amount.message}
              </p>
            )}
          </div>

          <div className="flex flex-col space-y-2 w-full">
            <Label htmlFor="category">Kategorie</Label>
            <Select
              value={watch("category")}
              onValueChange={(value) => setValue("category", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Wähle eine Kategorie" />
              </SelectTrigger>
              <SelectContent>
                {(selectedType === "EXPENSE"
                  ? categories.expenseCategories
                  : categories.incomeCategories
                ).map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && (
              <p className="text-sm text-destructive">
                {errors.category.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col space-y-2">
              <Label htmlFor="frequency">Frequenz</Label>
              <Select
                value={watch("frequency")}
                onValueChange={(value : Frequency) => setValue("frequency", value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Frequenz wählen" />
                </SelectTrigger>
                <SelectContent>
                  {frequencyOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col space-y-2">
              <Label htmlFor="interval">Intervall (Faktor)</Label>
              <Input
                id="interval"
                type="number"
                step="1"
                min={1}
                {...register("interval", { valueAsNumber: true })}
                className={errors.interval && "border-red-500"}
              />
              {errors.interval && (
                <p className="text-sm text-destructive">
                  {errors.interval.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col space-y-2">
              <Label htmlFor="startDate">Startdatum</Label>
              <div className="flex gap-2">
                <Input
                  id="startDate"
                  type="date"
                  {...register("startDate")}
                  className={errors.startDate && "border-red-500"}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setValue("startDate", today(), { shouldValidate: false })
                  }
                >
                  Today
                </Button>
              </div>
              {errors.startDate && (
                <p className="text-sm text-destructive">
                  {errors.startDate.message}
                </p>
              )}
            </div>
            <div className="flex flex-col space-y-2">
              <Label htmlFor="endDate">Enddatum (optional)</Label>
              <Input id="endDate" type="date" {...register("endDate")} />
              {errors.endDate && (
                <p className="text-sm text-destructive">
                  {errors.endDate.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            <Label htmlFor="description">Beschreibung (optional)</Label>
            <Input id="description" {...register("description")} />
          </div>

          <Button type="submit" className="w-full py-4 text-base sm:w-auto sm:min-w-44 sm:text-lg">
            Wiederkehrende Transaktion speichern
          </Button>
        </form>
      </div>
    </>
  );
};

export { CreateRecurringTransactionsForm };
