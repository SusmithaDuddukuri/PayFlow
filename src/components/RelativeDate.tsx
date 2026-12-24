"use client";

import { formatRelativeDate } from "@/lib/utils";

export default function RelativeDate({ dateStr }: { dateStr: string }) {
  return <>{formatRelativeDate(dateStr)}</>;
}
