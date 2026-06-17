import { activity, builderById, type ActivityType } from "@/lib/data";

const ICON: Record<ActivityType, string> = {
  ship: "◆",
  launch: "▲",
  post: "✎",
  fundraise: "$",
  milestone: "★",
  demo: "▶",
  commit: "•",
  join: "+",
};

/** Auto-scrolling headline strip of the latest real events. Pauses on hover. */
export function Ticker() {
  const items = activity.slice(0, 14).map((a) => {
    const b = builderById(a.builderId);
    const text = a.text.replace(/\s+/g, " ").slice(0, 90);
    return `${ICON[a.type] ?? "•"}  @${b.handle ?? b.name} — ${text}`;
  });
  const doubled = [...items, ...items];

  return (
    <div className="marquee-track overflow-hidden border-b border-[var(--color-line)] bg-red-500 text-[#ffebd2]">
      <div className="flex items-center py-2 text-sm">
        <span className="eyebrow ml-4 mr-5 shrink-0 border-r border-[#ffebd2]/40 pr-5 text-[#ffebd2]/90">
          latest
        </span>
        <div className="marquee">
          {doubled.map((text, i) => (
            <span key={i} className="mx-6 whitespace-nowrap">
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
