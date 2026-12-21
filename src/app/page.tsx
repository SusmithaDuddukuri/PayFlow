"use client";

import AppShell from "@/components/AppShell";
import BalanceCard from "@/components/BalanceCard";
import QuickContacts from "@/components/QuickContacts";
import TransactionList from "@/components/TransactionList";
import { useWallet } from "@/lib/store";
import Link from "next/link";

export default function DashboardPage() {
  const { transactions } = useWallet();

  return (
    <AppShell title="Dashboard">
      <div className="space-y-6">
        {/* Balance + Quick Contacts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <BalanceCard />
          </div>
          <div>
            <QuickContacts />
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="This Month Spent" value="₹42,546" change="+12%" up />
          <StatCard label="Received" value="₹25,400" change="+8%" up />
          <StatCard label="Pending Requests" value="1" change="—" />
          <StatCard label="Active Cards" value="2" change="—" />
        </div>

        {/* Transactions */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Recent Activity
            </h3>
            <Link
              href="/transactions"
              className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
            >
              See all
            </Link>
          </div>
          <TransactionList transactions={transactions} limit={6} showHeader={false} />
        </div>
      </div>
    </AppShell>
  );
}

function StatCard({
  label,
  value,
  change,
  up,
}: {
  label: string;
  value: string;
  change: string;
  up?: boolean;
}) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className="text-xl font-bold text-slate-900 dark:text-white">{value}</p>
      {change !== "—" && (
        <p
          className={`text-xs mt-1 font-medium ${
            up ? "text-emerald-600" : "text-red-500"
          }`}
        >
          {change} vs last month
        </p>
      )}
    </div>
  );
}
