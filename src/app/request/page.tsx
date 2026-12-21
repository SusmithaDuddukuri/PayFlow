"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import { useWallet } from "@/lib/store";
import { formatCurrency, getInitials, cn } from "@/lib/utils";
import { CheckIcon } from "@/components/Icons";

export default function RequestPage() {
  const { contacts, requestMoney } = useWallet();
  const router = useRouter();

  const [from, setFrom] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const num = Number(amount);
    if (!from.trim()) {
      setError("Please enter who to request from");
      return;
    }
    if (!num || num <= 0) {
      setError("Enter a valid amount");
      return;
    }

    requestMoney(from.trim(), num, note || "Payment request");
    setSuccess(true);
    setTimeout(() => {
      router.push("/transactions");
    }, 1800);
  };

  if (success) {
    return (
      <AppShell title="Request Money">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mb-4">
            <CheckIcon className="w-8 h-8 text-emerald-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
            Request Sent!
          </h3>
          <p className="text-slate-500 mt-2">
            Requested {formatCurrency(Number(amount))} from {from}
          </p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Request Money">
      <div className="max-w-lg mx-auto space-y-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Request from
            </label>
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Name or UPI ID"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                ₹
              </span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                min="1"
                className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xl font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Note (optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What's this for?"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/25"
          >
            Send Request
          </button>
        </form>

        <div>
          <p className="text-sm font-medium text-slate-500 mb-3">Contacts</p>
          <div className="grid grid-cols-2 gap-2">
            {contacts.slice(0, 6).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setFrom(c.name)}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl border text-left transition",
                  from === c.name
                    ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
                    : "border-slate-200 dark:border-slate-700 hover:border-indigo-300"
                )}
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-semibold">
                  {getInitials(c.name)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                    {c.name}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{c.upiId}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
