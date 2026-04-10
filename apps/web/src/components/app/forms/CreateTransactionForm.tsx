"use client";

import { useForm } from "react-hook-form";
import { useState } from "react"
import { transactionSchema } from "@/lib/zod";
import { createTransaction } from "@/actions/create-transaction"
import { zodResolver } from "@hookform/resolvers/zod";
import { TransactionFormValues } from "@/lib/zod"
import { BanknoteArrowUp, BanknoteArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";



const CreateTransactionForm = ({
  categories,
}: {
  categories: CategoriesFetchType;
}) => {
    const [error, setError] = useState<string>("");
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: "INCOME",
      amount: 0,
      category: "",
      date: "",
      description: "",
    },
  });

  const onSubmit = async (data: TransactionFormValues) => {

     try {
          await createTransaction(data);
          reset();
        } catch (err) {
          const message =
            err instanceof Error
              ? err.message
              : "Fehler beim Anlegen des Sparziels";
          setError(message);
        }
  };

  const selectedType = watch("type")
  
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
      className={`flex-1 cursor-pointer rounded-lg p-5 text-center text-base font-bold transition-transform transform sm:p-8 sm:text-lg lg:p-10 lg:text-xl ${
        selectedType === type ? "scale-105 shadow-lg" : "opacity-30"
      } flex items-center justify-center ${className}`}
    >
      {label}
    </div>
  );

  return (
    <>
      <h2 className="text-2xl font-semibold">Neue Transaktion</h2>
      <p className="mb-5 text-gray-500">
        Erstelle einen neue Transaktion um deinen Ein- und Audgaben im Blick zu
        behalten
      </p>
      <div className="flex w-full flex-col">
        {/* Income/Expense Auswahl */}
        <div className="mb-8 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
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

        {/* Formular */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex w-full max-w-4xl flex-col gap-6"
        >
          {/* Amount */}
          <div className="flex flex-col space-y-2">
            <Label htmlFor="amount">Betrag</Label>
            <div className="flex gap-2">
              <div
                className={`flex border border-gray-200 shadow-xs rounded-sm w-10 items-center justify-center ${errors.amount && "border-red-500"}`}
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

          {/* Category */}
          <div className="flex flex-col space-y-2 w-full">
            <Label htmlFor="category">Kategorie</Label>
            <Select
              value={watch("category")}
              onValueChange={(value) => setValue("category", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a Category" />
              </SelectTrigger>
              <SelectContent>
                {selectedType === "EXPENSE"
                  ? categories.expenseCategories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))
                  : categories.incomeCategories.map((cat) => (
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

          {/* Date */}
          <div className="flex flex-col space-y-2">
            <Label htmlFor="date">Datum</Label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                id="date"
                type="date"
                {...register("date")}
                className={errors.date && "border-red-500"}
              />
              <Button
                variant="outline"
                type="button"
                className="w-full sm:w-auto"
                onClick={() => {
                  const today = new Date();
                  const yyyy = today.getFullYear();
                  const mm = String(today.getMonth() + 1).padStart(2, "0");
                  const dd = String(today.getDate()).padStart(2, "0");
                  setValue("date", `${yyyy}-${mm}-${dd}`, {
                    shouldValidate: false,
                  });
                }}
              >
                Today
              </Button>
            </div>

            {errors.date && (
              <p className="text-sm text-destructive">{errors.date.message}</p>
            )}
          </div>

          {/* Description */}
          <div className="flex flex-col space-y-2">
            <Label htmlFor="description">Beschreibung (optional)</Label>
            <Input id="description" type="text" {...register("description")} />
          </div>

           {error && <p className="text-sm text-destructive">{error}</p>}
           
          <Button type="submit" className="w-full py-4 text-base sm:w-auto sm:min-w-44 sm:text-lg">
            {selectedType === "EXPENSE" ? (
              <BanknoteArrowDown height={30} />
            ) : (
              <BanknoteArrowUp />
            )}
            Erstellen
          </Button>
        </form>
      </div>
    </>
  );
};

export { CreateTransactionForm };
