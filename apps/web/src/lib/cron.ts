import cron from "node-cron";
import { processRecurringTransactions } from "@/lib/modules/recurring";

const globalForRecurringCron = globalThis as typeof globalThis & {
  recurringCronStarted?: boolean;
};

export function startRecurringJob() {
  if (globalForRecurringCron.recurringCronStarted) {
    return;
  }

  globalForRecurringCron.recurringCronStarted = true;

  cron.schedule(
    "0 0 * * *",
    async () => {
      await processRecurringTransactions();
    },
    { timezone: "Europe/Vienna" },
  );
}
