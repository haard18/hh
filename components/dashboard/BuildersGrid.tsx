import type { ElementType } from "react";
import { ArrowUpRight } from "lucide-react";
import { builders } from "@/lib/data";
import { compact } from "@/lib/time";
import { Avatar } from "@/components/ui/Avatar";

export function BuildersGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {builders.map((b) => {
        const Wrapper: ElementType = b.handle ? "a" : "div";
        const linkProps = b.handle
          ? {
              href: `https://x.com/${b.handle}`,
              target: "_blank",
              rel: "noreferrer",
            }
          : {};
        return (
          <Wrapper
            key={b.id}
            {...linkProps}
            className="group panel-hover flex flex-col gap-3 border-b border-r border-[var(--color-line)] p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar builder={b} size="lg" />
                <div className="min-w-0">
                  <p className="truncate text-sm text-[#1f1f1f]">{b.name}</p>
                  <p className="truncate text-xs text-[var(--color-muted-3)]">
                    {b.handle ? `@${b.handle} · ` : ""}
                    {b.role}
                  </p>
                </div>
              </div>
              {b.handle ? (
                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-[var(--color-line-strong)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-500"
                  aria-hidden="true"
                />
              ) : null}
            </div>

            <div>
              <p className="font-pixel text-2xl leading-none text-[#1f1f1f] group-hover:text-red-500">
                {b.project}
              </p>
              <p className="mt-2 text-sm leading-snug text-[var(--color-muted)]">
                {b.blurb}
              </p>
            </div>

            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
              <span
                className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] ${
                  b.projectUrl
                    ? "border-red-500 text-red-500"
                    : "border-[var(--color-line-strong)] text-[var(--color-muted-2)]"
                }`}
              >
                {b.projectUrl ? <span className="pulse-dot" /> : null}
                {b.projectUrl ? "live" : "building"}
              </span>
              <span className="text-xs tabular-nums text-[var(--color-muted-3)]">
                {b.posts7d} posts/7d · ♥ {compact(b.totalLikes)}
              </span>
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
}
