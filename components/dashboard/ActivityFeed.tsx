"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { activity, builderById, type ActivityType } from "@/lib/data";
import { Avatar } from "@/components/ui/Avatar";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { TimeAgo } from "@/components/ui/TimeAgo";

const TYPE_LABEL: Record<ActivityType, string> = {
  ship: "shipped",
  launch: "launched",
  post: "posted",
  fundraise: "raised",
  milestone: "milestone",
  demo: "demoed",
  commit: "committed",
  join: "joined",
};

const FILTERS: { key: string; label: string; types: ActivityType[] | null }[] = [
  { key: "all", label: "all", types: null },
  { key: "ships", label: "ships", types: ["ship", "launch"] },
  { key: "wins", label: "wins", types: ["fundraise", "milestone"] },
  { key: "talk", label: "talk", types: ["post", "demo"] },
];

export function ActivityFeed() {
  const [active, setActive] = useState("all");

  const rows = useMemo(() => {
    const f = FILTERS.find((x) => x.key === active);
    if (!f || !f.types) return activity;
    return activity.filter((a) => f.types!.includes(a.type));
  }, [active]);

  return (
    <div className="flex h-full flex-col">
      <PanelHeader
        eyebrow="real-time · from x"
        title="activity"
        action={
          <span className="flex items-center gap-2 text-xs text-[var(--color-muted-2)]">
            <span className="pulse-dot" /> live
          </span>
        }
      />

      <div className="flex flex-wrap gap-2 border-b border-[var(--color-line)] px-5 py-3">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setActive(f.key)}
            className={`border px-3 py-1 text-xs ${
              active === f.key
                ? "border-red-500 bg-red-500 text-[#ffebd2]"
                : "border-[var(--color-line-strong)] text-[var(--color-muted-2)] hover:border-[#1f1f1f] hover:text-[#1f1f1f]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ol className="feed-scroll max-h-[30rem] flex-1 divide-y divide-[var(--color-line)] overflow-y-auto lg:max-h-[38rem]">
        {rows.map((a) => {
          const b = builderById(a.builderId);
          return (
            <li key={a.id}>
              <a
                href={a.href}
                target="_blank"
                rel="noreferrer"
                className="block px-5 py-4 transition-colors hover:bg-[rgba(255,244,223,0.6)]"
              >
                <div className="flex gap-3">
                  <Avatar builder={b} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-red-500">{TYPE_LABEL[a.type]}</span>
                      <span className="text-[var(--color-muted-3)]">·</span>
                      <span className="truncate text-[var(--color-muted-2)]">
                        @{b.handle}
                      </span>
                      <TimeAgo
                        iso={a.createdISO}
                        baseline={a.baseline}
                        className="ml-auto shrink-0 tabular-nums text-[var(--color-muted-3)]"
                      />
                    </div>
                    <p className="mt-1 text-[15px] leading-snug text-[#1f1f1f]">
                      {a.text}
                      <ArrowUpRight
                        size={13}
                        className="ml-1 inline -translate-y-px text-[var(--color-muted-3)]"
                        aria-hidden="true"
                      />
                    </p>
                    {a.meta ? (
                      <span className="mt-2 inline-block border border-[var(--color-line)] px-1.5 py-0.5 text-[11px] text-[var(--color-muted-2)]">
                        {a.meta}
                      </span>
                    ) : null}
                  </div>
                </div>
              </a>
            </li>
          );
        })}
        {rows.length === 0 ? (
          <li className="px-5 py-10 text-center text-sm text-[var(--color-muted-3)]">
            nothing here yet.
          </li>
        ) : null}
      </ol>
    </div>
  );
}
