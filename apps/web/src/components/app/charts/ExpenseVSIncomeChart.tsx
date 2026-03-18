"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export function ExpenseVSIncomeChart({ data }: { data: any }) {
  const lineData = {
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
    <div className="w-full p-10 bg-gray-50 rounded-2xl h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Income vs Expense</h2>
        <p className="text-sm font-light">Last 15 days</p>
      </div>
      <Line data={lineData} options={lineOptions} className="aspect-video" />
    </div>
  );
}