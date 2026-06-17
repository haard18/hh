import { leaderboard } from "@/lib/data";
import { compact } from "@/lib/time";
import { Avatar } from "@/components/ui/Avatar";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { Sparkline } from "./Sparkline";

export function Leaderboard() {
  const rows = leaderboard();

  return (
    <div className="flex h-full flex-col">
      <PanelHeader
        eyebrow="who's loud on x"
        title="momentum"
        action={<span className="text-xs text-[var(--color-muted-3)]">7-day</span>}
      />
      <ol className="feed-scroll max-h-[30rem] flex-1 divide-y divide-[var(--color-line)] overflow-y-auto lg:max-h-[38rem]">
        {rows.map(({ builder: b }, i) => (
          <li
            key={b.id}
            className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-[rgba(255,244,223,0.6)]"
          >
            <span
              className={`w-6 shrink-0 font-pixel text-2xl leading-none tabular-nums ${
                i === 0 ? "text-red-500" : "text-[var(--color-muted-3)]"
              }`}
            >
              {i + 1}
            </span>
            <Avatar builder={b} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-[#1f1f1f]">{b.name}</p>
              <p className="truncate text-xs text-[var(--color-muted-3)]">
                {b.project} · {b.posts7d} posts · ♥ {compact(b.totalLikes)}
              </p>
            </div>
            <Sparkline data={b.momentum} accent={b.accent} />
          </li>
        ))}
      </ol>
    </div>
  );
}
