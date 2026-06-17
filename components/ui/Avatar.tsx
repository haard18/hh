import type { Builder } from "@/lib/data";

const sizes = {
  sm: "h-7 w-7 text-base",
  md: "h-9 w-9 text-lg",
  lg: "h-11 w-11 text-xl",
} as const;

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

/** Sharp pixel-font initials tile. No external images — on brand. */
export function Avatar({
  builder,
  size = "md",
}: {
  builder: Pick<Builder, "name" | "accent">;
  size?: keyof typeof sizes;
}) {
  const tint =
    builder.accent === "red"
      ? "bg-red-500 text-[#ffebd2]"
      : "bg-[#1f1f1f] text-[#ffebd2]";
  return (
    <span
      className={`inline-grid shrink-0 place-items-center font-pixel leading-none ${sizes[size]} ${tint}`}
      aria-hidden="true"
    >
      {initials(builder.name)}
    </span>
  );
}
