"use server"

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function getBarChartData() {

    const transactions = await prisma.transactions.findMany();

  // letzte 15 Tage Labels
  const days = Array.from({ length: 15 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (14 - i));
    date.setHours(0, 0, 0, 0);
    return date;
  });

  const labels = days.map((d) =>
    d.toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit' })
  );

  const incomeMap: Record<string, number> = {};
  const expenseMap: Record<string, number> = {};

  days.forEach((d) => {
    const key = d.toISOString().split('T')[0];
    incomeMap[key] = 0;
    expenseMap[key] = 0;
  });

  transactions.forEach((t) => {
    const date = new Date(t.transaction_date);
    date.setHours(0, 0, 0, 0);
    const key = date.toISOString().split('T')[0];

    if (!(key in incomeMap)) return;

    const amount = Number(t.amount);

    if (t.transaction_type === 'income') {
      incomeMap[key] += amount;
    } else {
      expenseMap[key] += amount;
    }
  });

  const incomeData = Object.values(incomeMap);
  const expenseData = Object.values(expenseMap);

  return {
    labels,
    datasets: [
      {
        label: 'Income',
        data: incomeData,
        borderColor: 'rgba(34,197,94,1)',
        backgroundColor: 'rgba(34,197,94,0.5)',
      },
      {
        label: 'Expense',
        data: expenseData,
        borderColor: 'rgba(239,68,68,1)',
        backgroundColor: 'rgba(239,68,68,0.5)',
      },
    ],
  }; 
}

