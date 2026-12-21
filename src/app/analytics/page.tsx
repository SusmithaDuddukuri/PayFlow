"use client";

import AppShell from "@/components/AppShell";
import { spendingByCategory, monthlySpending } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function AnalyticsPage() {
  const maxMonthly = Math.max(...monthlySpending.map((m) => m.amount));
  const totalSpent = spendingByCategory.reduce((s, c) => s + c.amount, 0);

  return (
    <AppShell title="Analytics">
      <div className="space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <p className="text-sm text-slate-500">Total Spent (6 mo)</p>
            <p className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">
              {formatCurrency(monthlySpending.reduce((s, m) => s + m.amount, 0))}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <p className="text-sm text-slate-500">This Month</p>
            <p className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">
              {formatCurrency(42546)}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <p className="text-sm text-slate-500">Top Category</p>
            <p className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">
              Bills
            </p>
          </div>
        </div>

        {/* Monthly bar chart */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-6">
            Monthly Spending
          </h3>
          <div className="flex items-end gap-3 h-48">
            {monthlySpending.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {formatCurrency(m.amount).replace("₹", "₹")}
                </span>
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600 to-purple-500 transition-all hover:opacity-90"
                  style={{ height: `${(m.amount / maxMonthly) * 100}%` }}
                />
                <span className="text-xs text-slate-500">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category breakdown */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-5">
            Spending by Category
          </h3>
          <div className="space-y-4">
            {spendingByCategory.map((cat) => {
              const pct = Math.round((cat.amount / totalSpent) * 100);
              return (
                <div key={cat.category}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {cat.category}
                    </span>
                    <span className="text-slate-500">
                      {formatCurrency(cat.amount)} · {pct}%
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: cat.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
