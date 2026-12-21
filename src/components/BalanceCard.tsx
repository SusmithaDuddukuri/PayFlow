"use client";

import { useWallet } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { ArrowDownIcon, ArrowUpIcon, QRIcon } from "./Icons";
import Link from "next/link";
import { useQR } from "./AppShell";

export default function BalanceCard() {
  const { balance, isLoaded } = useWallet();
  const { openQR } = useQR();

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 p-6 text-white shadow-xl shadow-indigo-500/20">
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5" />

      <div className="relative z-10">
        <p className="text-sm font-medium text-indigo-100 mb-1">
          Available Balance
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          {isLoaded ? formatCurrency(balance) : "••••••"}
        </h2>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/send"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-sm text-sm font-medium transition"
          >
            <ArrowUpIcon className="w-4 h-4" />
            Send
          </Link>
          <Link
            href="/request"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-sm text-sm font-medium transition"
          >
            <ArrowDownIcon className="w-4 h-4" />
            Request
          </Link>
          <button
            onClick={openQR}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 text-sm font-semibold transition"
          >
            <QRIcon className="w-4 h-4" />
            Scan QR
          </button>
        </div>
      </div>
    </div>
  );
}
