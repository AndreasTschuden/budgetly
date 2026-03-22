"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { savingGoalSchema, SavingGoalFormValues } from "@/lib/zod";
import { createSavingGoal } from "@/actions/create-saving-goal";

const CreateSavingGoalForm = () => {
  const [error, setError] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SavingGoalFormValues>({
    resolver: zodResolver(savingGoalSchema),
    defaultValues: {
      name: "",
      description: "",
      targetAmount: 0,
      currentAmount: 0,
    },
  });

  const onSubmit = async (data: SavingGoalFormValues) => {
    setError("");

    try {
      await createSavingGoal(data);
      reset();
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Fehler beim Anlegen des Sparziels";
      setError(message);
    }
  };

  return (
    <div className="w-full max-w-4xl flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-semibold">Neues Sparziel</h2>
        <p className="text-sm text-gray-500">
          Lege ein Sparziel an, um deine Fortschritte messbar zu machen.
        </p>
      </div>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full flex-col gap-6"
      >
        <div className="flex flex-col space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            {...register("name")}
            className={errors.name && "border-red-500"}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div className="flex flex-col space-y-2">
          <Label htmlFor="description">Beschreibung (optional)</Label>
          <textarea
            id="description"
            rows={3}
            className={`w-full rounded border border-gray-200 px-3 py-2 transition focus:border-sky-500 focus:outline-none ${
              errors.description && "border-red-500"
            }`}
            {...register("description")}
          />
          {errors.description && (
            <p className="text-sm text-destructive">
              {errors.description.message}
            </p>
          )}
        </div>

        <div className="flex flex-col space-y-2">
          <Label htmlFor="targetAmount">Zielbetrag (€)</Label>
          <Input
            id="targetAmount"
            type="number"
            step="0.01"
            {...register("targetAmount", { valueAsNumber: true })}
            className={errors.targetAmount && "border-red-500"}
          />
          {errors.targetAmount && (
            <p className="text-sm text-destructive">
              {errors.targetAmount.message}
            </p>
          )}
        </div>

        <div className="flex flex-col space-y-2">
          <Label htmlFor="currentAmount">Aktueller Betrag (€)</Label>
          <Input
            id="currentAmount"
            type="number"
            step="0.01"
            {...register("currentAmount", { valueAsNumber: true })}
            className={errors.currentAmount && "border-red-500"}
          />
          {errors.currentAmount && (
            <p className="text-sm text-destructive">
              {errors.currentAmount.message}
            </p>
          )}
        </div>

        <Button type="submit" className="w-1/3 py-4 text-lg">
          Sparziel speichern
        </Button>
      </form>
    </div>
  );
};

export { CreateSavingGoalForm };
