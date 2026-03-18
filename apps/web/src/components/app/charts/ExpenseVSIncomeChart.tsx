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
    <div className="space-y-8">
      <div className="w-full max-w-2xl p-10 bg-gray-50 rounded-2xl">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold mb-2">Income vs Expense</h2>
          <p className="text-sm font-light mb-2">Last 15 days</p>
        </div>
        <Line data={lineData} options={lineOptions} className="aspect-video" />
      </div>
    </div>
  );
}