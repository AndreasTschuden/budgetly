"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { TransactionFormValues, transactionSchema} from "@/lib/zod"
import { redirect } from "next/navigation";


export async function getCategories() {
  const result = await prisma.categories.findMany();

  const incomeCategories = result.filter(
    (category) => category.type === "INCOME",
  );
  const expenseCategories = result.filter(
    (category) => category.type === "EXPENSE",
  );

  const inCategories = incomeCategories.map((category) => category.name);
  const exCategories = expenseCategories.map((category) => category.name);

  return {
    incomeCategories: inCategories,
    expenseCategories: exCategories,
  } as CategoriesFetchType;
}

export async function createTransaction(data: TransactionFormValues) {
    const result = transactionSchema.safeParse(data);
    
    if (!result.success) {
      throw new Error(result.error.message);
    }

  const { amount, category, date, description, type } = data;

    const catResult = await prisma.categories.findFirst({
      where: {
        name: category,
      },
    });
  
    if(!catResult){
      throw new Error("the chosen category does not exist")
    }

    const session = await auth.api.getSession({
      headers: await headers() 
    })

    if(!session){
      throw new Error("no user logged in")
    }


    const transResult = await prisma.transactions.create({
      data: {
        id : crypto.randomUUID(),
        users_id : session.user.id,
        categories_id : catResult.id,
        amount,
        transaction_type : type,
        description : description || null,
        transaction_date : new Date(date),
        created_at : new Date(),
        updated_at : new Date()
      }
    })
    
    if(!transResult){
      throw new Error("Failed creating transaction")
    }

      redirect("/dashboard")
}
