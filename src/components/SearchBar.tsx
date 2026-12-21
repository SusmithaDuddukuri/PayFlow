"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon } from "./Icons";
import { useWallet } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function SearchBar() {
  const { transactions } = useWallet();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const results =
    query.trim().length >= 1
      ? transactions
          .filter(
            (t) =>
              t.counterparty.toLowerCase().includes(query.toLowerCase()) ||
              t.description.toLowerCase().includes(query.toLowerCase()) ||
              t.category?.toLowerCase().includes(query.toLowerCase())
          )
          .slice(0, 6)
      : [];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSelect = () => {
    setOpen(false);
    setQuery("");
    router.push("/transactions");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      setOpen(false);
      router.push(`/transactions?q=${encodeURIComponent(query)}`);
      setQuery("");
    }
  };

  return (
    <div className="relative hidden md:block" ref={ref}>
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 w-64">
        <SearchIcon className="w-4 h-4 shrink-0" />
        <input
          type="text"
          placeholder="Search transactions..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          className="bg-transparent outline-none text-sm w-full text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
        />
      </div>

      {open && query.trim() && (
        <div className="absolute left-0 top-full mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl z-50 overflow-hidden">
          {results.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-slate-500">
              No results for “{query}”
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto">
              {results.map((t) => {
                const isCredit = t.type === "receive" || t.type === "refund";
                return (
                  <li
                    key={t.id}
                    onClick={handleSelect}
                    className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition"
                  >
                    <div className="flex justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                          {t.counterparty}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {t.description} · {formatDate(t.date)}
                        </p>
                      </div>
                      <p
                        className={`text-sm font-semibold shrink-0 ${
                          isCredit
                            ? "text-emerald-600"
                            : "text-slate-900 dark:text-white"
                        }`}
                      >
                        {isCredit ? "+" : "-"}
                        {formatCurrency(t.amount)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <button
            onClick={() => {
              setOpen(false);
              router.push(`/transactions?q=${encodeURIComponent(query)}`);
              setQuery("");
            }}
            className="w-full px-4 py-2.5 text-sm text-indigo-600 font-medium border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
            View all results
          </button>
        </div>
      )}
    </div>
  );
}
