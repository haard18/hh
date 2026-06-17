"use client";

import { useEffect, useState } from "react";

/** Live IST clock for the header. Mount-gated to avoid hydration mismatch. */
export function Clock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = now
    ? new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "Asia/Kolkata",
        hour12: false,
      }).format(now)
    : "--:--:--";

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time} ist
    </span>
  );
}
