"use client";

import { useState, useRef, useEffect } from "react";
import { BellIcon, XIcon } from "./Icons";
import { cn } from "@/lib/utils";

const MOCK_NOTIFICATIONS = [
  {
    id: "n1",
    title: "Payment received",
    body: "₹15,000 credited from Acme Corp Pvt Ltd",
    time: "2h ago",
    unread: true,
  },
  {
    id: "n2",
    title: "Request pending",
    body: "Ananya Gupta requested ₹1,800 for movie tickets",
    time: "1d ago",
    unread: true,
  },
  {
    id: "n3",
    title: "Card frozen",
    body: "Your Travel Card ending 3341 was frozen",
    time: "2d ago",
    unread: false,
  },
  {
    id: "n4",
    title: "Subscription renewed",
    body: "Netflix Subscription of ₹899 was paid",
    time: "3d ago",
    unread: false,
  },
  {
    id: "n5",
    title: "Security alert",
    body: "New login detected from Chrome on Windows",
    time: "5d ago",
    unread: false,
  },
];

export default function NotificationsPanel() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(MOCK_NOTIFICATIONS);
  const ref = useRef<HTMLDivElement>(null);

  const unreadCount = items.filter((n) => n.unread).length;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        aria-label="Notifications"
      >
        <BellIcon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Notifications
            </h3>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  Mark all read
                </button>
              )}
              <button
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <XIcon className="w-4 h-4 text-slate-500" />
              </button>
            </div>
          </div>

          <ul className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {items.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-slate-500">
                No notifications
              </li>
            ) : (
              items.map((n) => (
                <li
                  key={n.id}
                  className={cn(
                    "px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition",
                    n.unread && "bg-indigo-50/50 dark:bg-indigo-900/10"
                  )}
                  onClick={() =>
                    setItems((prev) =>
                      prev.map((x) =>
                        x.id === n.id ? { ...x, unread: false } : x
                      )
                    )
                  }
                >
                  <div className="flex gap-3">
                    <div
                      className={cn(
                        "w-2 h-2 mt-2 rounded-full shrink-0",
                        n.unread ? "bg-indigo-500" : "bg-transparent"
                      )}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {n.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                        {n.body}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1">{n.time}</p>
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
