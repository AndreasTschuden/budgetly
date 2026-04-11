"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { RecurringTransactionFormValues , recurringTransactionSchema} from "@/lib/zod"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createRecurringTransaction(data: RecurringTransactionFormValues) {
  
    const result = recurringTransactionSchema.safeParse(data);
    
    if (!result.success) {
      throw new Error(result.error.message);
    }

  const session = await auth.api.getSession({
    headers: await headers(),
  })


  if (!session) {
    throw new Error("no user logged in")
  }

  const category = await prisma.categories.findFirst({
    where: { name: data.category },
  })

  if (!category) {
    throw new Error("the chosen category does not exist")
  }

  const startDate = new Date(data.startDate)
  const endDate = data.endDate ? new Date(data.endDate) : null

  const recurring = await prisma.recurring_transactions.create({
    data: {
      id: crypto.randomUUID(),
      users_id: session.user.id,
      categories_id: category.id,
      amount: data.amount,
      transaction_type: data.type,
      description: data.description || null,
      frequency: data.frequency,
      interval: data.interval,
      start_date: startDate,
      end_date: endDate,
      next_run_date: startDate,
      is_active: true,
      created_at: new Date(),
      updated_at: new Date(),
    },
  })

  if (!recurring) {
    throw new Error("Failed creating recurring transaction")
  }

    redirect("/dashboard")
}

export async function deleteRecurringTransaction(recurringTransactionId: string) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    throw new Error("no user logged in")
  }

  const result = await prisma.recurring_transactions.deleteMany({
    where: {
      id: recurringTransactionId,
      users_id: session.user.id,
    },
  })

  if (result.count === 0) {
    throw new Error("Recurring transaction not found")
  }

  revalidatePath("/dashboard")
}

export async function setRecurringTransactionActiveState(
  recurringTransactionId: string,
  isActive: boolean,
) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    throw new Error("no user logged in")
  }

  const result = await prisma.recurring_transactions.updateMany({
    where: {
      id: recurringTransactionId,
      users_id: session.user.id,
    },
    data: {
      is_active: isActive,
      updated_at: new Date(),
    },
  })

  if (result.count === 0) {
    throw new Error("Recurring transaction not found")
  }

  revalidatePath("/dashboard")
}
