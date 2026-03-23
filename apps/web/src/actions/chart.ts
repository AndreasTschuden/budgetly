"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function getBarChartData() {

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("No user logged in")
  }

  const transactions = await prisma.transactions.findMany({
    where: {
      users_id: session.user.id,
    },
  });

  if(!transactions){
    throw new Error("Error fetching data from the Database")
  }

  // letzte 15 Tage Labels
  const days = Array.from({ length: 15 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (14 - i));
    date.setHours(0, 0, 0, 0);
    return date;
  });

  const labels = days.map((d) =>
    d.toLocaleDateString("de-AT", { day: "2-digit", month: "2-digit" }),
  );

  const incomeMap: Record<string, number> = {};
  const expenseMap: Record<string, number> = {};

  days.forEach((d) => {
    const key = d.toISOString().split("T")[0];
    incomeMap[key] = 0;
    expenseMap[key] = 0;
  });

  transactions.forEach((t) => {
    const date = new Date(t.transaction_date);
    date.setHours(0, 0, 0, 0);
    const key = date.toISOString().split("T")[0];

    if (!(key in incomeMap)) return;

    const amount = Number(t.amount);

    if (t.transaction_type === "income") {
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
        label: "Income",
        data: incomeData,
        borderColor: "rgba(34,197,94,1)",
        backgroundColor: "rgba(34,197,94,0.5)",
      },
      {
        label: "Expense",
        data: expenseData,
        borderColor: "rgba(239,68,68,1)",
        backgroundColor: "rgba(239,68,68,0.5)",
      },
    ],
  };
}

export async function getExpenseByCategoryData() {
  const last30Days = new Date();
  last30Days.setDate(last30Days.getDate() - 30);
  last30Days.setHours(0, 0, 0, 0);

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("No user logged in")
  }

  const transactions = await prisma.transactions.findMany({
    where: {
      users_id : session.user.id,
      transaction_type: "expense",
      transaction_date: {
        gte: last30Days,
      },
    },
    include: {
      categories: true,
    },
  });

   if(!transactions){
    throw new Error("Error fetching data from the Database")
  }

  const expensesByCategory: Record<string, number> = {};

  transactions.forEach((transaction) => {
    const categoryName = transaction.categories?.name ?? "Uncategorized";
    expensesByCategory[categoryName] =
      (expensesByCategory[categoryName] ?? 0) + Number(transaction.amount);
  });

  const entries = Object.entries(expensesByCategory).map(
    ([category, amount]) => ({
      category,
      amount,
    }),
  );
  const sortedEntries = entries.sort((a, b) => b.amount - a.amount);

  const topEntries = sortedEntries.slice(0, 4);
  const otherEntries = sortedEntries.slice(4);

  if (otherEntries.length) {
    const othersSum = otherEntries.reduce(
      (sum, entry) => sum + entry.amount,
      0,
    );
    topEntries.push({ category: "Others", amount: othersSum });
  }

  const labels = topEntries.map((entry) => entry.category);
  const amounts = topEntries.map((entry) => entry.amount);

  if (labels.length === 0) {
    return {
      labels: ["No expenses"],
      datasets: [
        {
          data: [1],
          backgroundColor: ["rgba(156,163,175,0.6)"],
          borderColor: ["rgba(156,163,175,1)"],
          borderWidth: 2,
        },
      ],
    };
  }

  const backgroundPalette = [
    "rgba(239,68,68,0.8)",
    "rgba(220,38,38,0.8)",
    "rgba(185,28,28,0.8)",
    "rgba(153,27,27,0.8)",
    "rgba(127,29,29,0.8)",
    "rgba(190,18,60,0.8)",
    "rgba(153,27,27,0.75)",
    "rgba(185,28,28,0.75)",
    "rgba(220,38,38,0.75)",
  ];
  const borderPalette = [
    "rgba(239,68,68,1)",
    "rgba(220,38,38,1)",
    "rgba(185,28,28,1)",
    "rgba(153,27,27,1)",
    "rgba(127,29,29,1)",
    "rgba(190,18,60,1)",
    "rgba(153,27,27,0.95)",
    "rgba(185,28,28,0.95)",
    "rgba(220,38,38,0.95)",
  ];

  return {
    labels,
    datasets: [
      {
        data: amounts,
        backgroundColor: labels.map(
          (_, index) => backgroundPalette[index % backgroundPalette.length],
        ),
        borderColor: labels.map(
          (_, index) => borderPalette[index % borderPalette.length],
        ),
        borderWidth: 2,
      },
    ],
  };
}
