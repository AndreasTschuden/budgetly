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
    <div className="flex h-full w-full flex-col rounded-2xl border border-gray-200/80 bg-white/60 shadow-sm p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Expenses </h2>
        <p className="text-sm font-light">Letzte 30 Tage</p>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <Doughnut data={data} options={doughnutOptions} />
      </div>
    </div>
  );
}
