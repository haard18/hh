import { ArrowUpRight } from "lucide-react";
import { cohort, syncedAt } from "@/lib/data";
import { TimeAgo } from "@/components/ui/TimeAgo";

export function ClosingCTA() {
  return (
    <section className="border-t border-[var(--color-line)]">
      <div className="grid min-h-[42vh] place-items-center px-4 py-20 text-center md:px-6">
        <div>
          <p className="font-pixel text-5xl leading-[0.78] text-[#1f1f1f] md:text-8xl">
            talent is everywhere.
          </p>
          <p className="mt-4 font-pixel text-5xl leading-[0.78] text-red-500 md:text-8xl">
            opportunity is not.
          </p>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-[var(--color-muted)]">
            {cohort.name} is {cohort.size} builders shipping full-time for{" "}
            {cohort.totalDays} days in {cohort.location}. this is their scoreboard,
            live from x.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={cohort.applyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-red-500 px-5 py-3 text-[#ffebd2] hover:-translate-y-0.5"
            >
              follow the cohort
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href={cohort.xUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-[var(--color-line-strong)] px-5 py-3 text-[#1f1f1f] hover:border-[#1f1f1f]"
            >
              @{cohort.org}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DashFooter() {
  return (
    <footer className="border-t border-[var(--color-line)] px-4 py-8 md:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-[var(--color-muted-3)] sm:flex-row">
        <p>
          <span className="font-pixel text-base text-red-500">in-hq</span> ·{" "}
          {cohort.name} · {cohort.location}
        </p>
        <p className="flex items-center gap-1.5">
          <span className="pulse-dot" /> live via x · last sync{" "}
          <TimeAgo iso={syncedAt} baseline="now" />
        </p>
      </div>
    </footer>
  );
}
