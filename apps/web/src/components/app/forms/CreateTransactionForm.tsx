"use client";

import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";
import { transactionSchema } from "@/lib/zod";
import { createTransaction } from "@/app/actions/create-transaction"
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
    formState: { errors },
  } = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: "income",
      amount: 0,
      category: "",
      date: "",
      description: "",
    },
  });

  const onSubmit = async (data: TransactionFormValues) => {
    try{
      await createTransaction(data)
    }catch(e){

    }
  };

  const selectedType = watch("type");

  const Box = ({
    type,
    label,
    className,
  }: {
    type: "income" | "expense";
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
      <h2 className="text-2xl font-semibold">Neue Transaktion</h2>
      <p className="mb-5 text-gray-500">
        Erstelle einen neue Transaktion um deinen Ein- und Audgaben im Blick zu
        behalten
      </p>
      <div className="w-full min-h-screen flex flex-col">
        {/* Income/Expense Auswahl */}
        <div className="flex w-full max-w-4xl gap-6 mb-8">
          <Box
            type="income"
            label="Income"
            className="border-2 border-green-500 text-green-500"
          />
          <Box
            type="expense"
            label="Expense"
            className="border-2 border-red-500 text-red-500"
          />
        </div>

        {/* Formular */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full max-w-4xl flex flex-col gap-6"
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
                {selectedType === "expense"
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
            <div className="flex gap-2">
              <Input
                id="date"
                type="date"
                {...register("date")}
                className={errors.date && "border-red-500"}
              />
              <Button
                variant="outline"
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

          <Button type="submit" className="w-1/4 py-4 text-lg">
            {selectedType === "expense" ? (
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
