import type { ElementType } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { Avatar } from "@/components/ui/Avatar";

export function BuildBoard() {
  const items = projects();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => {
        const Wrapper: ElementType = p.url ? "a" : "div";
        const linkProps = p.url
          ? { href: p.url, target: "_blank", rel: "noreferrer" }
          : {};
        return (
          <Wrapper
            key={p.key}
            {...linkProps}
            className="group panel-hover flex flex-col gap-4 border-b border-r border-[var(--color-line)] p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-pixel text-3xl leading-[0.8] text-[#1f1f1f] group-hover:text-red-500">
                {p.name}
              </h3>
              <span
                className={`shrink-0 border px-2 py-1 text-[11px] ${
                  p.live
                    ? "border-red-500 text-red-500"
                    : "border-[var(--color-line-strong)] text-[var(--color-muted-2)]"
                }`}
              >
                {p.live ? "live" : "building"}
              </span>
            </div>

            <p className="text-[15px] leading-snug text-[var(--color-muted)]">
              {p.blurb}
            </p>

            <div className="mt-auto flex items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {p.builders.map((b) => (
                    <Avatar key={b.id} builder={b} size="sm" />
                  ))}
                </div>
                <span className="truncate text-sm text-[var(--color-muted-2)]">
                  {p.builders.map((b) => b.name.split(" ")[0]).join(" + ")}
                </span>
              </div>
              {p.url ? (
                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-[var(--color-muted-3)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-500"
                  aria-hidden="true"
                />
              ) : null}
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
}
