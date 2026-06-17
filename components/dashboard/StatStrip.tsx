import { cohortStats } from "@/lib/data";
import { compact } from "@/lib/time";

export function StatStrip() {
  const s = cohortStats();
  const cells: [string, string, string?][] = [
    ["builders", String(s.size), "in residence"],
    ["projects", String(s.projects), "in the house"],
    ["posts · 7d", String(s.posts7d), "across the cohort"],
    ["reach · 7d", compact(s.reach), "likes + reposts"],
    ["live", String(s.live), "shipped sites"],
  ];

  return (
    <section
      className="grid border-b border-[var(--color-line)] sm:grid-cols-2 md:grid-cols-5"
      aria-label="cohort stats"
    >
      {cells.map(([label, value, sub]) => (
        <div
          key={label}
          className="border-b border-[var(--color-line)] p-5 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
        >
          <p className="eyebrow">{label}</p>
          <p className="mt-3 font-pixel text-5xl leading-[0.8] text-[#1f1f1f]">
            {value}
          </p>
          {sub ? (
            <p className="mt-2 text-sm text-[var(--color-muted-3)]">{sub}</p>
          ) : null}
        </div>
      ))}
    </section>
  );
}
