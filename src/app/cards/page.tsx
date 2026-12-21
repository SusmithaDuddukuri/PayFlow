"use client";

import AppShell from "@/components/AppShell";
import { useWallet } from "@/lib/store";
import { cn } from "@/lib/utils";
import { PlusIcon } from "@/components/Icons";

export default function CardsPage() {
  const { cards, toggleCard } = useWallet();

  return (
    <AppShell title="Cards">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-slate-500 text-sm">
            Manage your physical and virtual cards
          </p>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition">
            <PlusIcon className="w-4 h-4" />
            Add Card
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div key={card.id} className="space-y-3">
              {/* Card visual */}
              <div
                className={cn(
                  "relative h-48 rounded-2xl p-5 text-white shadow-xl bg-gradient-to-br overflow-hidden transition",
                  card.color,
                  !card.isActive && "opacity-60 grayscale"
                )}
              >
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-white/70">PayFlow</p>
                      <p className="font-medium mt-0.5">{card.name}</p>
                    </div>
                    <span className="text-xs uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded">
                      {card.isVirtual ? "Virtual" : "Physical"}
                    </span>
                  </div>

                  <div>
                    <p className="text-lg tracking-[0.2em] font-mono">
                      •••• •••• •••• {card.last4}
                    </p>
                    <div className="flex justify-between items-end mt-3">
                      <div>
                        <p className="text-[10px] text-white/60">EXPIRES</p>
                        <p className="text-sm font-medium">{card.expiry}</p>
                      </div>
                      <p className="text-sm font-semibold uppercase tracking-wide">
                        {card.brand}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between px-1">
                <span
                  className={cn(
                    "text-xs font-medium px-2 py-1 rounded-full",
                    card.isActive
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  )}
                >
                  {card.isActive ? "Active" : "Frozen"}
                </span>
                <button
                  onClick={() => toggleCard(card.id)}
                  className={cn(
                    "text-sm font-medium px-3 py-1.5 rounded-lg transition",
                    card.isActive
                      ? "text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                      : "text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                  )}
                >
                  {card.isActive ? "Freeze" : "Unfreeze"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
