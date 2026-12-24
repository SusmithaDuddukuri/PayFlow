export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount: number, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Safe absolute date – does NOT depend on current time.
 * Safe for SSR / prerender.
 */
export function formatDate(dateStr: string) {
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

/**
 * Safe absolute time – does NOT depend on current time.
 */
export function formatTime(dateStr: string) {
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return "";
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export function generateId() {
  return (
    Math.random().toString(36).substring(2, 11) +
    Math.random().toString(36).substring(2, 7)
  );
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export const categoryColors: Record<string, string> = {
  Food: "#f97316",
  Shopping: "#8b5cf6",
  Travel: "#06b6d4",
  Bills: "#ef4444",
  Entertainment: "#ec4899",
  Health: "#22c55e",
  Transfer: "#3b82f6",
  Subscription: "#a855f7",
  Other: "#64748b",
};

export function formatRelativeDate(dateStr: string) {
  const date = new Date(dateStr);

  if (Number.isNaN(date.getTime())) return "—";

  const seconds = (date.getTime() - Date.now()) / 1000;
  const absSeconds = Math.abs(seconds);

  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [365 * 24 * 60 * 60, "year"],
    [30 * 24 * 60 * 60, "month"],
    [7 * 24 * 60 * 60, "week"],
    [24 * 60 * 60, "day"],
    [60 * 60, "hour"],
    [60, "minute"],
  ];

  const formatter = new Intl.RelativeTimeFormat("en", {
    numeric: "auto",
  });

  if (absSeconds < 60) {
    return formatter.format(Math.round(seconds), "second");
  }

  for (const [duration, unit] of units) {
    if (absSeconds >= duration) {
      return formatter.format(
        Math.round(seconds / duration),
        unit
      );
    }
  }

  return formatter.format(Math.round(seconds), "second");
}
