"use client";

import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export function IncomeVsExpenseDoughnut({ data }: { data: any }) {
  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
      tooltip: { enabled: true },
    },
  };

  return (
    <div className="w-full h-full p-10 bg-gray-50 rounded-2xl flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Income vs Expense</h2>
        <p className="text-sm font-light">Last 30 Days</p>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <Doughnut data={data} options={doughnutOptions} />
      </div>
    </div>
  );
}
