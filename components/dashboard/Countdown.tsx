"use client";

import { useEffect, useState } from "react";
import { cohort } from "@/lib/data";
import { computeCountdown, type Countdown as CountdownT } from "@/lib/time";

function Cell({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span
        className="font-pixel text-5xl leading-[0.8] tabular-nums text-[#1f1f1f] md:text-7xl"
        suppressHydrationWarning
      >
        {String(value).padStart(2, "0")}
      </span>
      <span className="eyebrow mt-2">{label}</span>
    </div>
  );
}

export function Countdown() {
  const [cd, setCd] = useState<CountdownT | null>(null);

  useEffect(() => {
    const tick = () =>
      setCd(computeCountdown(cohort.startISO, cohort.demoDayISO, Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pct = cd ? Math.round(cd.progress * 100) : 0;
  const currentDay = cd?.currentDay ?? 1;

  return (
    <div className="px-5 py-6 md:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="eyebrow">demo day · {cohort.location}</p>
        <p className="text-sm text-[var(--color-muted-2)]" suppressHydrationWarning>
          day{" "}
          <span className="font-pixel text-base text-red-500">{currentDay}</span>{" "}
          of {cohort.totalDays}
        </p>
      </div>

      <div className="mt-5 flex items-start justify-between gap-3 md:justify-start md:gap-10">
        <Cell value={cd?.days ?? 0} label="days" />
        <span className="font-pixel text-4xl leading-[0.8] text-[var(--color-line-strong)] md:text-7xl">
          :
        </span>
        <Cell value={cd?.hours ?? 0} label="hrs" />
        <span className="font-pixel text-4xl leading-[0.8] text-[var(--color-line-strong)] md:text-7xl">
          :
        </span>
        <Cell value={cd?.minutes ?? 0} label="min" />
        <span className="hidden font-pixel text-4xl leading-[0.8] text-[var(--color-line-strong)] sm:inline md:text-7xl">
          :
        </span>
        <div className="hidden sm:block">
          <Cell value={cd?.seconds ?? 0} label="sec" />
        </div>
      </div>

      {/* residency progress bar */}
      <div className="mt-6">
        <div className="flex items-center justify-between text-xs text-[var(--color-muted-3)]">
          <span>kickoff</span>
          <span suppressHydrationWarning>{pct}% elapsed</span>
          <span>demo day</span>
        </div>
        <div className="relative mt-2 h-2 w-full overflow-hidden border border-[var(--color-line)] bg-[rgba(31,31,31,0.04)]">
          <div
            className="h-full bg-red-500 transition-[width] duration-700 ease-out"
            style={{ width: `${pct}%` }}
            suppressHydrationWarning
          />
        </div>
      </div>
    </div>
  );
}
