import React from "react";
import { ExpenseVSIncomeChart } from "@/components/app/charts/ExpenseVSIncomeChart";
import { IncomeVsExpenseDoughnut } from "@/components/app/charts/IncomeVsExpenseDoughnut";
import { getBarChartData, getExpenseByCategoryData } from "@/actions/chart";
import { getSavingGoals} from "@/actions/saving-goals";
import { SavingGoalCard } from "@/components/app/SavingGoalCard"



const Dashboard = async () => {
  const lineChartData = await getBarChartData();
  const doughnutData = await getExpenseByCategoryData();
  const savingGoals = await getSavingGoals();
  const hasGoals = savingGoals.length > 0;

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
        <div className="w-1/3">Monthly Fixed costs</div>
      </div>
    </div>
  );
};

export default Dashboard;
