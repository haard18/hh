import { builders, cohort } from "@/lib/data";

export function HouseCard() {
  const onDash = builders.length;
  const facts: [string, string][] = [
    ["villa", cohort.villa],
    ["location", cohort.location],
    ["format", `${cohort.totalDays} days · full-time`],
    ["in residence", `${cohort.size} builders`],
    ["on this board", `${onDash} tracked`],
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-6 px-5 py-6 md:px-6">
      <div>
        <p className="eyebrow">cohort · {cohort.edition}</p>
        <h1 className="mt-2 font-pixel text-6xl leading-[0.78] text-red-500 md:text-7xl">
          {cohort.name}
        </h1>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[var(--color-muted)]">
          one villa. one cohort. everyone shipping in the same room, in public,
          until demo day.
        </p>
      </div>

      <dl className="divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]">
        {facts.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-4 py-2.5">
            <dt className="eyebrow">{k}</dt>
            <dd className="text-sm text-[#1f1f1f]">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
