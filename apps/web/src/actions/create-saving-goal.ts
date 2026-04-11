"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { SavingGoalFormValues , savingGoalSchema} from "@/lib/zod";
import { redirect } from "next/navigation";

export async function createSavingGoal(data: SavingGoalFormValues) {

  const result = savingGoalSchema.safeParse(data);
  
  if (!result.success) {
    throw new Error(result.error.message);
  }


  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("no user logged in");
  }

  const savingGoal = await prisma.saving_goals.create({
    data: {
      id: crypto.randomUUID(),
      users_id: session.user.id,
      name: data.name,
      description: data.description?.trim() || null,
      target_amount: data.targetAmount,
      current_amount: data.currentAmount ?? 0,
      created_at: new Date(),
      updated_at: new Date(),
    },
  });

  if (!savingGoal) {
    throw new Error("Failed creating saving goal");
  }

  redirect("/dashboard")
}
