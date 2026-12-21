"use client";

import Link from "next/link";
import { useWallet } from "@/lib/store";
import { getInitials } from "@/lib/utils";

export default function QuickContacts() {
  const { contacts } = useWallet();
  const recent = contacts.filter((c) => c.recentAmount).slice(0, 6);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-900 dark:text-white">
          Quick Pay
        </h3>
        <Link
          href="/send"
          className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
        >
          View all
        </Link>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-hide">
        {recent.map((contact) => (
          <Link
            key={contact.id}
            href="/send"
            className="flex flex-col items-center gap-2 min-w-[72px] group"
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm group-hover:scale-105 transition shadow-md">
              {getInitials(contact.name)}
            </div>
            <span className="text-xs text-slate-600 dark:text-slate-400 text-center truncate w-full">
              {contact.name.split(" ")[0]}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
