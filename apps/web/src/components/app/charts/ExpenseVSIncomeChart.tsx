"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ChartData,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

type ExpenseVsIncomeChartData = ChartData<"line", number[], string>;

export function ExpenseVSIncomeChart({ data }: { data: ExpenseVsIncomeChartData }) {
  const lineData: ExpenseVsIncomeChartData = {
    labels: data.labels,
    datasets: data.datasets,
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
      tooltip: { enabled: true },
    },
  };

  return (
    <div className="h-full w-full rounded-2xl border border-gray-200/80 bg-white/60 p-4 shadow-sm p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Income vs Expense</h2>
        <p className="text-sm font-light">Last 15 days</p>
      </div>
      <div className="min-h-[220px] sm:min-h-[280px]">
        <Line data={lineData} options={lineOptions} className="aspect-video" />
      </div>
    </div>
  );
}
