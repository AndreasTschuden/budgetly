export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { startRecurringJob } = await import("@/lib/cron");
    startRecurringJob();
  }
}
