import React from "react";
import { ExpenseVSIncomeChart } from "@/components/app/charts/ExpenseVSIncomeChart";
import { IncomeVsExpenseDoughnut } from "@/components/app/charts/IncomeVsExpenseDoughnut";
import { getBarChartData, getExpenseByCategoryData } from "@/actions/chart";
import { getSavingGoals } from "@/actions/get-saving-goals";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(value);

const Dashboard = async () => {
  const lineChartData = await getBarChartData();
  const doughnutData = await getExpenseByCategoryData();
  const savingGoals = await getSavingGoals();
  const hasGoals = savingGoals.length > 0;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-stretch">
        <div className="min-w-0 flex-[2]">
          <ExpenseVSIncomeChart data={lineChartData} />
        </div>
        <div className="min-w-0 flex-1">
          <IncomeVsExpenseDoughnut data={doughnutData} />
        </div>
      </div>
      <div className="flex">
        <section className="flex flex-col gap-4 w-2/3">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Sparziele
            </p>
            <h2 className="text-2xl font-semibold">
              {hasGoals ? "Deine aktiven Ziele" : "Noch keine Sparziele"}
            </h2>
          </div>

          {hasGoals ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
              {savingGoals.map((goal) => {
                const progress =
                  goal.targetAmount === 0
                    ? 0
                    : Math.min(
                        100,
                        (goal.currentAmount / goal.targetAmount) * 100,
                      );

                return (
                  <article
                    key={goal.id}
                    className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white/60 p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
                          Ziel
                        </p>
                        <h3 className="text-lg font-semibold text-slate-900">
                          {goal.name}
                        </h3>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="rounded-full border border-sky-300 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-500 shadow-sm transition hover:bg-sky-100"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="rounded-full border border-red-300 bg-red-50 px-3 py-1 text-xs font-semibold text-red-500 shadow-sm transition hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-slate-500">
                      {goal.description ?? "Keine Beschreibung vorhanden"}
                    </p>
                    <div className="text-sm font-semibold text-slate-700">
                      {formatCurrency(goal.currentAmount)} /{" "}
                      {formatCurrency(goal.targetAmount)}
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.4em] text-gray-500">
                        <span>Fortschritt</span>
                        <span>{Math.floor(progress)}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-sky-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </article>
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
        <div className="w-1/3">Monthly Fixed costs</div>
      </div>
    </div>
  );
};

export default Dashboard;
