import type { ReactNode } from "react";

/** Eyebrow label + title row used at the top of every panel. */
export function PanelHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-[var(--color-line)] px-5 py-4">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-2 font-pixel text-3xl leading-[0.8] text-[#1f1f1f] md:text-4xl">
          {title}
        </h2>
      </div>
      {action ? <div className="shrink-0 pb-1">{action}</div> : null}
    </div>
  );
}
