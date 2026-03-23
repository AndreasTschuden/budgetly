"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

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