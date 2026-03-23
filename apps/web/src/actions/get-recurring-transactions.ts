"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function getRecurringTransactions() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("no user logged in");
  }

  const recurring = await prisma.recurring_transactions.findMany({
    where: {
      users_id: session.user.id,
    },
    include: {
      categories: true,
    },
    orderBy: {
      next_run_date: "asc",
    },
  });

   if(!recurring){
    throw new Error("Error fetching data from the Database")
  }

  return recurring.map((entry) => ({
    id: entry.id,
    amount: entry.amount.toNumber(),
    transactionType: entry.transaction_type,
    frequency: entry.frequency,
    interval: entry.interval,
    nextRunDate: entry.next_run_date.toISOString(),
    description: entry.description,
    category: entry.categories.name,
    isActive: entry.is_active,
  }));
}
