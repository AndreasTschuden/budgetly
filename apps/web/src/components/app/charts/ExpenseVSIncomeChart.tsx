"use client";

import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

// Chart.js Komponenten registrieren
ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

export function ExpenseVSIncomeChart() {
  // Bar Chart: Income vs Expense
  const barData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Income",
        data: [5000, 6000, 5500, 7000, 6500],
        backgroundColor: "rgb(34,197,94)", // grün
      },
      {
        label: "Expense",
        data: [4000, 4500, 4200, 5000, 4800],
        backgroundColor: "rgb(239,68,68)", // rot
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
      tooltip: { enabled: true },
    },
  };

  // Doughnut Chart: Expense by Category
  const doughnutData = {
    labels: ["Rent", "Food", "Entertainment", "Transport"],
    datasets: [
      {
        label: "Expenses",
        data: [1500, 800, 400, 300],
        backgroundColor: ["#f87171", "#60a5fa", "#fbbf24", "#34d399"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="space-y-8 flex">
      {/* Bar Chart: Income vs Expense */}
      <div className="w-full max-w-2xl mx-auto">
        <h2 className="text-lg font-semibold mb-2">Income vs Expense</h2>
        <Bar data={barData} options={barOptions} className="aspect-video"/>
      </div>

      {/* Doughnut Chart: Expenses by Category */}
      <div className="w-full max-w-md mx-auto">
        <h2 className="text-lg font-semibold mb-2">Expenses by Category</h2>
        <Doughnut data={doughnutData} className="aspect-square" />
      </div>
    </div>
  );
}