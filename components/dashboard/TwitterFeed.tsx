import { builderById, cohort, tweets } from "@/lib/data";
import { compact } from "@/lib/time";
import { Avatar } from "@/components/ui/Avatar";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { TimeAgo } from "@/components/ui/TimeAgo";

function Stat({ glyph, value }: { glyph: string; value: number }) {
  return (
    <span className="flex items-center gap-1 tabular-nums">
      <span aria-hidden="true" className="text-sm leading-none">
        {glyph}
      </span>
      {compact(value)}
    </span>
  );
}

export function TwitterFeed() {
  return (
    <div className="flex h-full flex-col">
      <PanelHeader
        eyebrow="from the villa"
        title="on x"
        action={
          <a
            href={cohort.xUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-[var(--color-muted-2)] underline-offset-4 hover:text-red-500 hover:underline"
          >
            @{cohort.org} ↗
          </a>
        }
      />
      <ol className="feed-scroll max-h-[30rem] flex-1 divide-y divide-[var(--color-line)] overflow-y-auto lg:max-h-[38rem]">
        {tweets.map((t) => {
          const b = builderById(t.builderId);
          return (
            <li key={t.id}>
              <a
                href={t.url}
                target="_blank"
                rel="noreferrer"
                className="block px-5 py-4 transition-colors hover:bg-[rgba(255,244,223,0.6)]"
              >
                <div className="flex items-center gap-3">
                  <Avatar builder={b} size="md" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-[#1f1f1f]">{b.name}</p>
                    <p className="truncate text-xs text-[var(--color-muted-3)]">
                      @{b.handle}
                    </p>
                  </div>
                  <TimeAgo
                    iso={t.createdISO}
                    baseline={t.baseline}
                    className="shrink-0 self-start text-xs tabular-nums text-[var(--color-muted-3)]"
                  />
                </div>
                <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-[var(--color-muted)]">
                  {t.text}
                </p>
                <div className="mt-3 flex items-center gap-5 text-xs text-[var(--color-muted-3)]">
                  <Stat glyph="↩" value={t.replies} />
                  <Stat glyph="↻" value={t.reposts} />
                  <Stat glyph="♥" value={t.likes} />
                </div>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
