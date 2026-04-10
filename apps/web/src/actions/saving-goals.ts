"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { SavingGoalFormValues, savingGoalSchema } from "@/lib/zod";
import { revalidatePath } from "next/cache";

export async function getSavingGoals(): Promise<SavingGoalCardType[]> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("no user logged in");
  }

  const goals = await prisma.saving_goals.findMany({
    where: {
      users_id: session.user.id,
    },
    orderBy: {
      created_at: "desc",
    },
  });
  
   if(!goals){
    throw new Error("Error fetching data from the Database")
  }

  return goals.map((goal) => ({
    id: goal.id,
    name: goal.name,
    description: goal.description,
    targetAmount: goal.target_amount.toNumber(),
    currentAmount: goal.current_amount.toNumber(),
    completedAt: goal.completed_at?.toISOString() ?? null,
  }));
}

export async function getSavingGoalById(
  savingGoalId: string,
): Promise<SavingGoalCardType | null> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("no user logged in");
  }

  const goal = await prisma.saving_goals.findFirst({
    where: {
      id: savingGoalId,
      users_id: session.user.id,
    },
  });

  if (!goal) {
    return null;
  }

  return {
    id: goal.id,
    name: goal.name,
    description: goal.description,
    targetAmount: goal.target_amount.toNumber(),
    currentAmount: goal.current_amount.toNumber(),
    completedAt: goal.completed_at?.toISOString() ?? null,
  };
}

export async function updateSavingGoal(
  savingGoalId: string,
  data: SavingGoalFormValues,
) {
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

  const updated = await prisma.saving_goals.updateMany({
    where: {
      id: savingGoalId,
      users_id: session.user.id,
    },
    data: {
      name: data.name,
      description: data.description?.trim() || null,
      target_amount: data.targetAmount,
      current_amount: data.currentAmount,
      updated_at: new Date(),
    },
  });

  if (updated.count === 0) {
    throw new Error("Sparziel wurde nicht gefunden");
  }

  revalidatePath("/dashboard");
}

export async function deleteSavingGoal(savingGoalId : string) {
  
  const success = await prisma.saving_goals.delete({
    where : {
      id : savingGoalId
    }
  })

   if(!success){
    throw new Error("Error fetching data from the Database")
  }

}
