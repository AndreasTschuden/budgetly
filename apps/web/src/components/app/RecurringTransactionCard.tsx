"use client";

import {
  deleteRecurringTransaction,
  setRecurringTransactionActiveState,
} from "@/actions/recurring-transactions";
import { useRouter } from "next/navigation";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(value);

const frequencyLabels: Record<string, string> = {
  DAILY: "Täglich",
  WEEKLY: "Wöchentlich",
  MONTHLY: "Monatlich",
  YEARLY: "Jährlich",
};

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "short",
  }).format(new Date(value));

const RecurringTransactionCard = ({
  entry,
}: {
  entry: RecurringTransactionCardType;
}) => {
  const router = useRouter();

  return (
    <article className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-gray-200/80 bg-white/60 p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
            {frequencyLabels[entry.frequency] ?? entry.frequency}
          </p>
          <h3 className="text-lg font-semibold text-slate-900">{entry.category}</h3>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${
            entry.isActive
              ? "border-emerald-300 text-emerald-600 bg-emerald-50"
              : "border-gray-300 text-gray-500 bg-gray-50"
          }`}
        >
          {entry.isActive ? "Aktiv" : "Inaktiv"}
        </span>
      </div>

      <p className="text-sm text-slate-500">
        {entry.description ?? "Keine Beschreibung verfügbar"}
      </p>

      <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
        <span>{formatCurrency(entry.amount)}</span>
        <span
          className={`uppercase tracking-[0.3em] text-xs text-gray-500 ${
            entry.transactionType === "INCOME" ? "text-green-500" : "text-red-500"
          }`}
        >
          {entry.transactionType}
        </span>
      </div>

      <div className="text-xs text-gray-500">
        <div className="flex items-center justify-between">
          <span>Nächster Lauf:</span>
          <span>{formatDate(entry.nextRunDate)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Intervall:</span>
          <span>{entry.interval}×</span>
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="button"
          className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600 shadow-sm transition hover:bg-amber-100"
          onClick={async () => {
            await setRecurringTransactionActiveState(entry.id, !entry.isActive);
            router.refresh();
          }}
        >
          {entry.isActive ? "Inaktiv setzen" : "Aktivieren"}
        </button>
        <button
          type="button"
          className="rounded-full border border-red-300 bg-red-50 px-3 py-1 text-xs font-semibold text-red-500 shadow-sm transition hover:bg-red-100"
          onClick={async () => {
            await deleteRecurringTransaction(entry.id);
            router.refresh();
          }}
        >
          Delete
        </button>
      </div>
    </article>
  );
};

export { RecurringTransactionCard };
