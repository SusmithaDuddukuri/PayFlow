"use client";

import { useEffect, useState } from "react";
import { formatDate, formatRelativeDate } from "@/lib/utils";

export default function RelativeDate({ dateStr }: { dateStr: string }) {
  const [label, setLabel] = useState(() => formatDate(dateStr));

  useEffect(() => {
    setLabel(formatRelativeDate(dateStr));
  }, [dateStr]);

  return <>{label}</>;
}
