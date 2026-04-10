"use client";

import { deleteSavingGoal } from "@/actions/saving-goals";
import { useRouter } from "next/navigation";


const formatCurrency = (value: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(value);

const SavingGoalCard = ({ goal, progress}: { goal: SavingGoalCardType , progress : number}) => {



const router = useRouter();
  return (
    <article
      className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white/60 p-4 shadow-sm"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
            Ziel
          </p>
          <h3 className="text-lg font-semibold text-slate-900">{goal.name}</h3>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="rounded-full border border-sky-300 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-500 shadow-sm transition hover:bg-sky-100"
            onClick={() => {
              router.push(`/dashboard/edit-saving-goal/${goal.id}`);
            }}
          >
            Edit
          </button>
          <button
            type="button"
            className="rounded-full border border-red-300 bg-red-50 px-3 py-1 text-xs font-semibold text-red-500 shadow-sm transition hover:bg-red-100"
            onClick={async () => {
                await deleteSavingGoal(goal.id)
                router.refresh();
            }}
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
};

export { SavingGoalCard };
