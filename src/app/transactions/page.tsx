"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import AppShell from "@/components/AppShell";
import TransactionList from "@/components/TransactionList";
import { useWallet } from "@/lib/store";
import { SearchIcon } from "@/components/Icons";
import { cn } from "@/lib/utils";
import { Suspense } from "react";

const filters = ["All", "Send", "Receive", "Payment", "Request", "Pending"] as const;

function TransactionsContent() {
  const { transactions } = useWallet();
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState(initialQ);

  useEffect(() => {
    setQuery(initialQ);
  }, [initialQ]);

  const filtered = useMemo(() => {
    return transactions.filter((txn) => {
      const matchesFilter =
        filter === "All" ||
        (filter === "Pending" && txn.status === "pending") ||
        (filter === "Send" && txn.type === "send") ||
        (filter === "Receive" && txn.type === "receive") ||
        (filter === "Payment" && txn.type === "payment") ||
        (filter === "Request" && txn.type === "request");

      const matchesQuery =
        !query ||
        txn.counterparty.toLowerCase().includes(query.toLowerCase()) ||
        txn.description.toLowerCase().includes(query.toLowerCase()) ||
        (txn.category && txn.category.toLowerCase().includes(query.toLowerCase()));

      return matchesFilter && matchesQuery;
    });
  }, [transactions, filter, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <SearchIcon className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name or description..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent outline-none text-sm w-full text-slate-700 dark:text-slate-200"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition",
              filter === f
                ? "bg-indigo-600 text-white"
                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <TransactionList transactions={filtered} showHeader={false} />
    </div>
  );
}

export default function TransactionsPage() {
  return (
    <AppShell title="Transactions">
      <Suspense fallback={<div className="text-center py-12 text-slate-500">Loading...</div>}>
        <TransactionsContent />
      </Suspense>
    </AppShell>
  );
}
