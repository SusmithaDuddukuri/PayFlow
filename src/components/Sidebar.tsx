"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  HomeIcon,
  TransactionsIcon,
  CardsIcon,
  AnalyticsIcon,
  SendIcon,
  RequestIcon,
  SettingsIcon,
  QRIcon,
} from "./Icons";

const navItems = [
  { href: "/", label: "Dashboard", icon: HomeIcon },
  { href: "/transactions", label: "Transactions", icon: TransactionsIcon },
  { href: "/cards", label: "Cards", icon: CardsIcon },
  { href: "/analytics", label: "Analytics", icon: AnalyticsIcon },
  { href: "/send", label: "Send Money", icon: SendIcon },
  { href: "/request", label: "Request", icon: RequestIcon },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
];

export default function Sidebar({
  open,
  onClose,
  onScanQR,
}: {
  open: boolean;
  onClose: () => void;
  onScanQR: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-64 bg-slate-950 text-white flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center gap-3 px-6 py-6 border-b border-white/10">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-lg">
            P
          </div>
          <div>
            <h1 className="font-semibold text-lg tracking-tight">PayFlow</h1>
            <p className="text-xs text-slate-400">Smart Payments</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  active
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => {
              onClose();
              onScanQR();
            }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-sm font-semibold hover:opacity-90 transition"
          >
            <QRIcon className="w-5 h-5" />
            Scan & Pay
          </button>
        </div>
      </aside>
    </>
  );
}
