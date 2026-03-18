"use client";

import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ChartData,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

type IncomeVsExpenseDoughnutData = ChartData<"doughnut", number[], string>;

export function IncomeVsExpenseDoughnut({ data }: { data: IncomeVsExpenseDoughnutData }) {
  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
      tooltip: { enabled: true },
    },
  };

  return (
    <div className="flex h-full w-full flex-col rounded-2xl bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Income vs Expense</h2>
        <p className="text-sm font-light">Last 30 Days</p>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <Doughnut data={data} options={doughnutOptions} />
      </div>
    </div>
  );
}
