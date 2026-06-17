"use client";

import { useEffect, useState } from "react";
import { relativeFromMinutes } from "@/lib/time";

/**
 * Renders `baseline` (the relative string baked at sync time) on the server and
 * for the first client paint — so hydration matches exactly — then upgrades to a
 * live value computed from the absolute `iso` once mounted, and keeps it fresh.
 */
export function TimeAgo({
  iso,
  baseline,
  className,
}: {
  iso: string;
  baseline: string;
  className?: string;
}) {
  const [label, setLabel] = useState(baseline);

  useEffect(() => {
    const update = () => {
      const min = (Date.now() - new Date(iso).getTime()) / 60_000;
      setLabel(relativeFromMinutes(Math.max(0, min)));
    };
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [iso]);

  return (
    <time dateTime={iso} className={className} suppressHydrationWarning>
      {label}
    </time>
  );
}
