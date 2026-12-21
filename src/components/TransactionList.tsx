"use client";

import { Transaction } from "@/types";
import { formatCurrency, formatDate, formatTime, getInitials, cn } from "@/lib/utils";
import { ArrowDownIcon, ArrowUpIcon } from "./Icons";

interface Props {
  transactions: Transaction[];
  limit?: number;
  showHeader?: boolean;
}

export default function TransactionList({
  transactions,
  limit,
  showHeader = true,
}: Props) {
  const list = limit ? transactions.slice(0, limit) : transactions;

  if (list.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        No transactions found
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      {showHeader && (
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            Recent Transactions
          </h3>
        </div>
      )}

      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {list.map((txn) => {
          const isCredit = txn.type === "receive" || txn.type === "refund";
          const isPending = txn.status === "pending";

          return (
            <li
              key={txn.id}
              className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition"
            >
              {/* Avatar / Icon */}
              <div
                className={cn(
                  "w-11 h-11 rounded-full flex items-center justify-center text-sm font-semibold shrink-0",
                  isCredit
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400"
                    : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                )}
              >
                {isCredit ? (
                  <ArrowDownIcon className="w-5 h-5" />
                ) : (
                  <ArrowUpIcon className="w-5 h-5" />
                )}
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-slate-900 dark:text-white truncate">
                  {txn.counterparty}
                </p>
                <p className="text-sm text-slate-500 truncate">
                  {txn.description} · {formatDate(txn.date)}
                </p>
              </div>

              {/* Amount & Status */}
              <div className="text-right shrink-0">
                <p
                  className={cn(
                    "font-semibold",
                    isCredit
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-slate-900 dark:text-white"
                  )}
                >
                  {isCredit ? "+" : "-"}
                  {formatCurrency(txn.amount)}
                </p>
                <p
                  className={cn(
                    "text-xs mt-0.5",
                    isPending
                      ? "text-amber-600"
                      : txn.status === "failed"
                      ? "text-red-500"
                      : "text-slate-400"
                  )}
                >
                  {isPending ? "Pending" : formatTime(txn.date)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
