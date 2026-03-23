import React from "react";
import { ExpenseVSIncomeChart } from "@/components/app/charts/ExpenseVSIncomeChart";
import { IncomeVsExpenseDoughnut } from "@/components/app/charts/IncomeVsExpenseDoughnut";
import { getBarChartData, getExpenseByCategoryData } from "@/actions/chart";
import { getSavingGoals } from "@/actions/saving-goals";
import { getRecurringTransactions } from "@/actions/get-recurring-transactions";
import { SavingGoalCard } from "@/components/app/SavingGoalCard";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(value);

const frequencyLabels: Record<string, string> = {
  DAILY: "Täglich",
  WEEKLY: "Wöchentlich",
  MONTHLY: "Monatlich",
  YEARLY: "Jährlich",
};

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "short",
  }).format(new Date(value));

const Dashboard = async () => {
  const lineChartData = await getBarChartData();
  const doughnutData = await getExpenseByCategoryData();
  const savingGoals = await getSavingGoals();
  const hasGoals = savingGoals.length > 0;
  const recurringTransactions = await getRecurringTransactions();
  const hasRecurring = recurringTransactions.length > 0;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-stretch">
        <div className="min-w-0 flex-2">
          <ExpenseVSIncomeChart data={lineChartData} />
        </div>
        <div className="min-w-0 flex-1">
          <IncomeVsExpenseDoughnut data={doughnutData} />
        </div>
      </div>
      <div>
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Sparziele
            </p>
            <h2 className="text-2xl font-semibold">
              {hasGoals ? "Deine aktiven Ziele" : "Noch keine Sparziele"}
            </h2>
          </div>

          {hasGoals ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {savingGoals.map((goal) => {
                const progress =
                  goal.targetAmount === 0
                    ? 0
                    : Math.min(
                        100,
                        (goal.currentAmount / goal.targetAmount) * 100,
                      );

                return (
                  <SavingGoalCard goal={goal} key={goal.id} progress={progress}/>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              Sobald du dein erstes Sparziel legst, erscheint es hier unterhalb
              der Charts.
            </p>
          )}
        </section>
        <section className="flex flex-col gap-4 mt-18">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Wiederkehrende Kosten
            </p>
            <h2 className="text-2xl font-semibold">
              {hasRecurring ? "Deine wiederkehrenden Transaktionen" : "Noch keine wiederkehrenden Transaktionen"}
            </h2>
          </div>

          {hasRecurring ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {recurringTransactions.map((entry) => (
                <article
                  key={entry.id}
                  className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-gray-200/80 bg-white/60 p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
                        {frequencyLabels[entry.frequency] ?? entry.frequency}
                      </p>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {entry.category}
                      </h3>
                    </div>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                        entry.isActive
                          ? "border-emerald-300 text-emerald-600 bg-emerald-50"
                          : "border-gray-300 text-gray-500 bg-gray-50"
                      }`}
                    >
                      {entry.isActive ? "Aktiv" : "Inaktiv"}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500">
                    {entry.description ?? "Keine Beschreibung verfügbar"}
                  </p>
                  <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
                    <span>{formatCurrency(entry.amount)}</span>
                    <span className={`uppercase tracking-[0.3em] text-xs text-gray-500 ${entry.transactionType === "income" ? "text-red-500" : "text-green-500"}`}>
                      {entry.transactionType}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    <div className="flex items-center justify-between">
                      <span>Nächster Lauf:</span>
                      <span>{formatDate(entry.nextRunDate)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Intervall:</span>
                      <span>{entry.interval}×</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              Definiere ein wiederkehrendes Ziel, damit wir deine regelmäßigen
              Kosten hier aufschlüsseln.
            </p>
          )}
        </section>
        </div>
    </div>
  );
};

export default Dashboard;
