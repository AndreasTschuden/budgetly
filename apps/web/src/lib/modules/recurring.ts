import { prisma } from "@/lib/prisma";

const addIntervalToDate = (
  date: Date,
  frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY",
  interval: number,
): Date => {
  const next = new Date(date);

  switch (frequency) {
    case "DAILY":
      next.setDate(next.getDate() + interval);
      break;
    case "WEEKLY":
      next.setDate(next.getDate() + interval * 7);
      break;
    case "MONTHLY":
      next.setMonth(next.getMonth() + interval);
      break;
    case "YEARLY":
      next.setFullYear(next.getFullYear() + interval);
      break;
  }

  return next;
};

export async function processRecurringTransactions(referenceDate = new Date()) {
  const now = referenceDate;

  const dueRecurringTransactions = await prisma.recurring_transactions.findMany({
    where: {
      is_active: true,
      next_run_date: {
        lte: now,
      },
    },
    orderBy: {
      next_run_date: "asc",
    },
  });

  let createdTransactions = 0;
  let processedRules = 0;

  for (const recurring of dueRecurringTransactions) {
    const result = await prisma.$transaction(async (tx) => {
      let runDate = new Date(recurring.next_run_date);
      let createdForRule = 0;

      while (runDate <= now) {
        if (recurring.end_date && runDate > recurring.end_date) {
          break;
        }

        const existingTransaction = await tx.transactions.findFirst({
          where: {
            users_id: recurring.users_id,
            categories_id: recurring.categories_id,
            amount: recurring.amount,
            transaction_type: recurring.transaction_type,
            description: recurring.description,
            transaction_date: runDate,
          },
        });

        if (!existingTransaction) {
          await tx.transactions.create({
            data: {
              id: crypto.randomUUID(),
              users_id: recurring.users_id,
              categories_id: recurring.categories_id,
              amount: recurring.amount,
              transaction_type: recurring.transaction_type,
              description: recurring.description,
              transaction_date: runDate,
              created_at: new Date(),
              updated_at: new Date(),
            },
          });

          createdForRule += 1;
        }

        runDate = addIntervalToDate(runDate, recurring.frequency, recurring.interval);
      }

      const shouldDeactivate =
        recurring.end_date !== null && runDate > recurring.end_date;

      await tx.recurring_transactions.update({
        where: {
          id: recurring.id,
        },
        data: {
          next_run_date: runDate,
          is_active: shouldDeactivate ? false : recurring.is_active,
          updated_at: new Date(),
        },
      });

      return {
        createdForRule,
      };
    });

    processedRules += 1;
    createdTransactions += result.createdForRule;
  }

  return {
    processedRules,
    createdTransactions,
  };
}
